package data

import (
	"context"
	"database/sql"
	"log"
	"social-network/internal/validator"
	"time"
)

type Event struct {
	ID            int64     `json:"id"`
	Title         string    `json:"title"`
	Description   string    `json:"decription"`
	ImageURL      string    `json:"image_event"`
	CreatedAt     time.Time `json:"createdat"`
	Duration 	  int       `json:"duration"`
	AuthorID      int64     `json:"author_id"`
	AuthorName    string    `json:"author_name"`
	GroupID       int64     `json:"group_id"`
	AuthorAvatar  string    `json:"image_author"`
}
type EventModel struct {
	DB *sql.DB
}

func (c EventModel) Insert(event *Event) error {
	query := `
		INSERT INTO events (title, description, image_url, duration, user_id, group_id) 
		VALUES (?,?,?,?,?,?) 
		RETURNING id, created_at`
	args := []interface{}{event.Title, event.Description, event.ImageURL, event.Duration, event.AuthorID, event.GroupID}
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	return c.DB.QueryRowContext(ctx, query, args...).Scan(&event.ID, &event.CreatedAt)
}
func (c CommentModel) ListEvent(group_id int) ([]Event, error) {
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	query := `SELECT 
				events.id,
				events.title,
				events.image_url,
				events.group_id,
				events.created_at,
				events.duration,
				events.description,
				users.id,
				users.firstname || ' ' || users.lastname AS full_name,
				users.avatar
			FROM events INNER JOIN users ON events.group_id=group.id
			WHERE group_id=?`
	var listEvent []Event
	rows, err := c.DB.QueryContext(ctx, query, group_id)
	if err != nil {
		log.Fatal(err)
		return []Event{}, err
	}
	for rows.Next() {
		var event Event
		err = rows.Scan(
			&event.ID,
			&event.Description,
			&event.Title,
			&event.ImageURL,
			&event.GroupID,
			&event.CreatedAt,
			&event.AuthorID,
			&event.AuthorName,
			&event.Duration,
			&event.AuthorAvatar)
		if err != nil {
			log.Fatal(err)
			return []Event{}, err
		}
		listEvent = append(listEvent, event)
	}
	return listEvent, nil
}
func ValidateEvent(v *validator.Validator, event *Event) {
	v.Check(event.Title != "", "title", "must be provided")
	v.Check(event.Title != "", "description", "must be provided")
}
