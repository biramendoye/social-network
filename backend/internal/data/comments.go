package data

import (
	"context"
	"database/sql"
	"log"
	"social-network/internal/validator"
	"time"
)

type Comment struct {
	ID              int64     `json:"id"`
	Content         string    `json:"content"`
	ImageURL        string    `json:"image_comment"`
	CreatedAt       time.Time `json:"createdat"`
	AuthorID        int64     `json:"author_id"`
	AuthorFirstName string    `json:"author_first_name"`
	AuthorLastName  string    `json:"author_last_name"`
	PostID          int64     `json:"post_id"`
	AuthorAvatar    string    `json:"image_author"`
}
type CommentModel struct {
	DB *sql.DB
}

func (c CommentModel) Insert(comment *Comment) error {
	query := `
		INSERT INTO comments (content,image_url,user_id, post_id) 
		VALUES (?,?,?,?) 
		RETURNING id, created_at`
	args := []interface{}{comment.Content, comment.ImageURL, comment.AuthorID, comment.PostID}
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	return c.DB.QueryRowContext(ctx, query, args...).Scan(&comment.ID, &comment.CreatedAt)
}
func (c CommentModel) GetPostComments(idPost int) ([]Comment, error) {
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	query := `SELECT 
				comments.id,
				comments.content,
				comments.image_url,
				comments.post_id,
				comments.created_at,
				users.id,
				users.firstname,
				users.lastname,
				users.avatar
			FROM comments INNER JOIN users ON comments.user_id=users.id
			WHERE post_id=?`
	var listComment []Comment
	rows, err := c.DB.QueryContext(ctx, query, idPost)
	if err != nil {
		log.Fatal(err)
		return []Comment{}, err
	}
	for rows.Next() {
		var comment Comment
		err = rows.Scan(
			&comment.ID,
			&comment.Content,
			&comment.ImageURL,
			&comment.PostID,
			&comment.CreatedAt,
			&comment.AuthorID,
			&comment.AuthorFirstName,
			&comment.AuthorLastName,
			&comment.AuthorAvatar)
		if err != nil {
			log.Fatal(err)
			return []Comment{}, err
		}
		listComment = append(listComment, comment)
	}
	return listComment, nil
}
func ValidateComment(v *validator.Validator, comment *Comment) {
	v.Check(comment.Content != "" || comment.ImageURL != "", "content or comment image", "must be provided")
}
