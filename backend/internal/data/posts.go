package data

import (
	"context"
	"database/sql"
	"social-network/internal/validator"
	"time"
)

type Post struct {
	ID         int64     `json:"id"`
	Content    string    `json:"content"`
	ImageURL   string    `json:"image"`
	Status     string    `json:"status"`
	CreatedAt  time.Time `json:"createdat"`
	AuthorID   int64     `json:"author_id"`
	AuthorName string    `json:"author_name"`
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

func (p PostModel) GetAll() {}

// func (p PostModel) GetPostByID() {}

func (p PostModel) GetUserPosts() {}

func ValidatePost(v *validator.Validator, post *Post) {
	v.Check(post.Content != "", "content", "must be provided")
}
