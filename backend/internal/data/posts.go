package data

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"social-network/internal/validator"
	"time"
)

type Post struct {
	ID          int64     `json:"id"`
	Content     string    `json:"content"`
	ImageURL    string    `json:"image"`
	Status      string    `json:"status"`
	CreatedAt   time.Time `json:"createdat"`
	AuthorID    int64     `json:"author_id"`
	AuthorName  string    `json:"author_name"`
	AuthorImage string    `json:"author_image"`
	NumLikes    int       `json:"likes"`
}

type PostModel struct {
	DB *sql.DB
}

func (p PostModel) Insert(post *Post) error {
	query := `
		INSERT INTO posts (content,status,image_url,user_id) 
		VALUES (?,?,?,?) 
		RETURNING id, created_at`

	args := []interface{}{post.Content, post.Status, post.ImageURL, post.AuthorID}

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	return p.DB.QueryRowContext(ctx, query, args...).Scan(&post.ID, &post.CreatedAt)
}

func (p PostModel) InsertPostWithSpecificUsers(post *Post, userIDs []int) error {
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	queryPost := `
		INSERT INTO posts (content,status,image_url,user_id) 
		VALUES (?,?,?,?) 
		RETURNING id, created_at`

	queryVisibilities := `INSERT INTO post_visibilities(user_id, post_id) VALUES (?,?)`

	args := []interface{}{post.Content, post.Status, post.ImageURL, post.AuthorID}

	tx, err := p.DB.BeginTx(ctx, nil)
	if err != nil {
		return tx.Rollback()
	}

	err = tx.QueryRowContext(ctx, queryPost, args...).Scan(&post.ID, &post.CreatedAt)
	if err != nil {
		return tx.Rollback()
	}

	for _, id := range userIDs {
		result, err := tx.ExecContext(ctx, queryVisibilities, id, post.ID)
		if err != nil {
			return tx.Rollback()
		}

		numRows, err := result.RowsAffected()
		if err != nil {
			return tx.Rollback()
		}

		if numRows == 0 {
			return tx.Rollback()
		}

	}

	return tx.Commit()
}

func (p PostModel) Exist(id int) (bool, error) {
	query := `SELECT id FROM posts WHERE id = ? `

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	err := p.DB.QueryRowContext(ctx, query, id).Scan(&id)
	if err != nil {
		switch {
		case errors.Is(err, sql.ErrNoRows):
			return false, nil
		default:
			return false, err
		}
	}
	return true, nil
}

// GetUserPosts retrieve all posts created by a specific user
func (p PostModel) GetUserPosts(userID int64) ([]*Post, error) {
	query := `
		SELECT 
			posts.id,
			posts.content,
			posts.status,
			posts.image_url,
			posts.created_at,
			posts.user_id,
			users.firstname || ' ' || users.lastname AS full_name 
		FROM posts 
		JOIN users 
		ON posts.user_id = users.id 
		WHERE users.id = ? 
		ORDER BY posts.created_at DESC`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	args := []interface{}{userID, userID}

	rows, err := p.DB.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	posts := []*Post{}

	for rows.Next() {
		var post Post
		err := rows.Scan(
			&post.ID,
			&post.Content,
			&post.Status,
			&post.ImageURL,
			&post.CreatedAt,
			&post.AuthorID,
			&post.AuthorName,
		)
		if err != nil {
			return nil, err
		}

		posts = append(posts, &post)
	}

	if err = rows.Err(); err != nil {
		return nil, err
	}

	return posts, nil
}

func (p PostModel) Delete(id int) error {
	query := `
		DELETE 
		FROM posts 
		WHERE id = ?`

	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()

	result, err := p.DB.ExecContext(ctx, query, id)
	if err != nil {
		return err
	}

	numRows, err := result.RowsAffected()
	if err != nil {
		return err
	}

	if numRows == 0 {
		return ErrRecordNotFound
	}

	return nil
}

func ValidatePost(v *validator.Validator, post *Post) {
	v.Check(post.Content != "" || post.ImageURL != "", "content or post image", "must be provided")
	v.Check(validator.In(post.Status, "public", "private", "followers", "group"), "status", "invalid post status")
}

// GetFeedPosts is a combination of all public posts, posts that are not public created by the specified user
// , private posts created by user you follow  and posts allowed
func (p PostModel) GetFeedPosts(userID int64) ([]*Post, error) {
	query := `
		SELECT 
		posts.id,
		posts.content,
		posts.status,
		posts.image_url,
		posts.created_at,
		posts.user_id,
		users.firstname || ' ' || users.lastname AS full_name,
		users.avatar,
		COUNT(likes.post_id) AS num_likes 
		FROM posts 
		JOIN users ON posts.user_id = users.id 
		LEFT JOIN likes ON posts.id = likes.post_id 
		WHERE 
		posts.status = 'public' 
		OR (
			posts.user_id = ? 
			AND 
			posts.status != 'public'
		) 
		OR (
			posts.status = 'private' 
			AND 
			posts.user_id IN (
				SELECT 
				followers.target_id 
				FROM followers 
				WHERE 
				followers.status = 'accepted' 
				AND 
				followers.initiator_id = ?
			)
		)
		OR (
			posts.status = 'followers' 
			AND 
			? IN (
				SELECT 
					v.user_id 
					FROM post_visibilities AS v
			)
		) 
		GROUP BY posts.id 
		ORDER BY posts.created_at DESC`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	args := []interface{}{userID, userID, userID}

	rows, err := p.DB.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	posts := []*Post{}
	totalPosts := 0

	for rows.Next() {
		var post Post
		err := rows.Scan(
			&post.ID,
			&post.Content,
			&post.Status,
			&post.ImageURL,
			&post.CreatedAt,
			&post.AuthorID,
			&post.AuthorName,
			&post.AuthorImage,
			&post.NumLikes,
		)
		if err != nil {
			return nil, err
		}

		totalPosts++
		posts = append(posts, &post)
	}

	if err = rows.Err(); err != nil {
		return nil, err
	}

	// metadata := calculateMetadata(totalPosts, filters.Page, filters.PageSize)

	return posts, nil
}

// to get all post for one goup
func (p PostModel) GetPostsByGroup(groupID int64) ([]*Post, error) {
	query := `
		SELECT 
		posts.id,
		posts.content,
		posts.status,
		posts.image_url,
		posts.created_at,
		posts.user_id,
		users.firstname || ' ' || users.lastname AS full_name,
		users.avatar,
		COUNT(likes.post_id) AS num_likes 
		FROM posts 
		JOIN users ON posts.user_id = users.id 
		INNER JOIN postsgroup ON posts.id = postsgroup.post_id
		INNER JOIN groups ON postsgroup.group_id = groups.id 
		LEFT JOIN likes ON posts.id = likes.post_id 
		WHERE groups.id = ?  
		GROUP BY posts.id 
		ORDER BY posts.created_at DESC
		`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	args := []interface{}{groupID}

	rows, err := p.DB.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	posts := []*Post{}
	totalPosts := 0

	for rows.Next() {
		var post Post
		err := rows.Scan(
			&post.ID,
			&post.Content,
			&post.Status,
			&post.ImageURL,
			&post.CreatedAt,
			&post.AuthorID,
			&post.AuthorName,
			&post.AuthorImage,
			&post.NumLikes,
		)
		if err != nil {
			return nil, err
		}

		totalPosts++
		posts = append(posts, &post)
	}

	if err = rows.Err(); err != nil {
		return nil, err
	}

	// metadata := calculateMetadata(totalPosts, filters.Page, filters.PageSize)

	return posts, nil
}

func (p PostModel) InsertPostGroup(postID, groupID int) error {
	query := `
		INSERT INTO postsgroup (group_id,post_id) 
		VALUES (?,?) RETURNING id`

	args := []interface{}{groupID, postID}

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	err := p.DB.QueryRowContext(ctx, query, args...).Scan(&postID)
	if err != nil {
		fmt.Println("erreur---------------:", err, "post", postID, "id", groupID)
	}
	return err
}
