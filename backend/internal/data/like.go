package data

import (
	"context"
	"database/sql"
	"fmt"
	"log"
	"social-network/internal/validator"
	"time"
)

type Like struct {
	Liked        bool      `json:"liked"`
	LikedAt      time.Time `json:"liked_at"`
	AuthorID     int64     `json:"author_id"`
	AuthorName   string    `json:"author_name"`
	PostID       int64     `json:"post_id"`
	AuthorAvatar string    `json:"image_author"`
}
type LikeModel struct {
	DB *sql.DB
}

func (likeModel LikeModel) Insert(like *Like) error {
	query := `
		INSERT INTO likes (user_id, post_id) 
		VALUES (?,?) 
		RETURNING created_at`
	args := []interface{}{like.AuthorID, like.PostID}
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	return likeModel.DB.QueryRowContext(ctx, query, args...).Scan(&like.LikedAt)
}
func (c LikeModel) GetPostLikes(idPost int) ([]Like, error) {
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	query := `SELECT 
				likes.post_id,
				likes.created_at,
				users.id,
				users.firstname || ' ' || users.lastname AS full_name
			FROM likes INNER JOIN users ON likes.user_id=users.id
			WHERE post_id=?`
	var listLike []Like
	rows, err := c.DB.QueryContext(ctx, query, idPost)
	if err != nil {
		log.Fatal(err)
		return []Like{}, err
	}
	for rows.Next() {
		var like Like
		err = rows.Scan(
			&like.PostID,
			&like.LikedAt,
			&like.AuthorID,
			&like.AuthorName)
		if err != nil {
			log.Fatal(err)
			return []Like{}, err
		}
		listLike = append(listLike, like)
	}
	return listLike, nil
}
func (likeModel LikeModel) IsLiked(post_id, user_id int) (Like, error) {
	query := `SELECT 
				likes.post_id,
				likes.created_at,
				users.id,
				users.firstname || ' ' || users.lastname AS full_name
			FROM likes INNER JOIN users ON likes.user_id=users.id
			WHERE post_id=? AND user_id = ? `
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	var like Like
	err := likeModel.DB.QueryRowContext(ctx, query, post_id, user_id).Scan(
		&like.PostID,
		&like.LikedAt,
		&like.AuthorID,
		&like.AuthorName)
	if err != nil {
		fmt.Println("==============",err)
		return Like{}, err
	}
	return like, nil
}

func (like LikeModel) Delete(post_id, user_id int) error {
	query := `
		DELETE 
		FROM likes 
		WHERE user_id = ? AND post_id = ?`
	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()

	result, err := like.DB.ExecContext(ctx, query, user_id, post_id)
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

func ValidateLike(v *validator.Validator, like *Like) {
}
