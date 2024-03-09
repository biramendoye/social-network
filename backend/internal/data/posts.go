package data

import (
	"context"
	"database/sql"
	"errors"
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

// GetPublicPosts retrieve all public posts
func (p PostModel) GetPublicPosts(filters Filters) ([]*Post, Metadata, error) {
	query := `
		SELECT 
			(SELECT COUNT(*) FROM posts WHERE posts.status = 'public') AS  total_posts,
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
		JOIN users 
		ON posts.user_id = users.id 
		LEFT JOIN likes 
		ON posts.id = likes.post_id 
		WHERE posts.status = 'public' 
		GROUP BY posts.id 
		ORDER BY posts.created_at DESC 
		LIMIT ? OFFSET ?`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	args := []interface{}{filters.limit(), filters.offset()}

	rows, err := p.DB.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, Metadata{}, err
	}
	defer rows.Close()

	totalRecords := 0
	posts := []*Post{}

	for rows.Next() {
		var post Post
		err := rows.Scan(
			&totalRecords,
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
			return nil, Metadata{}, err
		}

		posts = append(posts, &post)
	}

	if err = rows.Err(); err != nil {
		return nil, Metadata{}, err
	}

	metadata := calculateMetadata(totalRecords, filters.Page, filters.PageSize)

	return posts, metadata, nil
}

// GetFollowersPrivatePost retrieve all private posts of users you follow
func (p PostModel) GetFollowersPrivatePost(userID int64, filters Filters) ([]*Post, Metadata, error) {
	query := `
	SELECT (
		SELECT COUNT(*) 
		FROM posts 
		WHERE posts.status = 'private' AND posts.user_id IN (
				SELECT followers.target_id 
				FROM followers 
				WHERE followers.status = 'accepted' AND followers.initiator_id = ?)
		) AS total_posts,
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
	JOIN users 
	ON posts.user_id = users.id 
	LEFT JOIN likes 
	ON posts.id = likes.post_id 
	WHERE posts.status = 'private' AND posts.user_id IN (
		SELECT followers.target_id 
		FROM followers 
		WHERE followers.status = 'accepted' AND followers.initiator_id = ?) 
	GROUP BY posts.id 
	ORDER BY posts.created_at DESC 
	LIMIT ? OFFSET ?`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	args := []interface{}{userID, userID, filters.limit(), filters.offset()}

	rows, err := p.DB.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, Metadata{}, err
	}
	defer rows.Close()

	totalRecords := 0
	posts := []*Post{}

	for rows.Next() {
		var post Post
		err := rows.Scan(
			&totalRecords,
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
			return nil, Metadata{}, err
		}

		posts = append(posts, &post)
	}

	if err = rows.Err(); err != nil {
		return nil, Metadata{}, err
	}

	metadata := calculateMetadata(totalRecords, filters.Page, filters.PageSize)

	return posts, metadata, nil
}

// GetUserPosts retrieve all posts created by a specific user
func (p PostModel) GetUserPosts(userID int64, filters Filters) ([]*Post, Metadata, error) {
	query := `
		SELECT 
			(SELECT COUNT(*) FROM posts WHERE posts.user_id = ?) AS  total_posts,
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
		ORDER BY posts.created_at DESC 
		LIMIT ? OFFSET ?`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	args := []interface{}{userID, userID, filters.limit(), filters.offset()}

	rows, err := p.DB.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, Metadata{}, err
	}
	defer rows.Close()

	totalRecords := 0
	posts := []*Post{}

	for rows.Next() {
		var post Post
		err := rows.Scan(
			&totalRecords,
			&post.ID,
			&post.Content,
			&post.Status,
			&post.ImageURL,
			&post.CreatedAt,
			&post.AuthorID,
			&post.AuthorName,
		)
		if err != nil {
			return nil, Metadata{}, err
		}

		posts = append(posts, &post)
	}

	if err = rows.Err(); err != nil {
		return nil, Metadata{}, err
	}

	metadata := calculateMetadata(totalRecords, filters.Page, filters.PageSize)

	return posts, metadata, nil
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
	v.Check(post.Content != "", "content", "must be provided")
	v.Check(validator.In(post.Status, "public", "private", "followers"), "status", "invalid post status")
}
