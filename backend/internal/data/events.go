package data

import (
	"context"
	"database/sql"
	"log"
	"social-network/internal/validator"
	"time"
)

type Event struct {
	ID           int64     `json:"id"`
	Title        string    `json:"title"`
	Description  string    `json:"decription"`
	ImageURL     string    `json:"image_event"`
	CreatedAt    time.Time `json:"createdat"`
	AuthorID     int64     `json:"author_id"`
	AuthorName   string    `json:"author_name"`
	AuthorAvatar string    `json:"image_author"`
}
type EventModel struct {
	DB *sql.DB
}

func (c EventModel) Insert(event *Event) error {
	query := `
		INSERT INTO events (title, description, image_url, user_id) 
		VALUES (?,?,?,?) 
		RETURNING id, created_at`
	args := []interface{}{event.Title, event.Description, event.ImageURL, event.AuthorID}
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	return c.DB.QueryRowContext(ctx, query, args...).Scan(&event.ID, &event.CreatedAt)
}
func (c EventModel) ListEvent(event_id int) ([]Event, error) {
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	query := `SELECT 
				events.id,
				events.title,
				events.image_url,
				events.created_at,
				events.description,
				users.id,
				users.firstname || ' ' || users.lastname AS full_name,
				users.avatar
			FROM events INNER JOIN users ON events.id=event.id
			WHERE event_id=?`
	var listEvent []Event
	rows, err := c.DB.QueryContext(ctx, query, event_id)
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
			&event.CreatedAt,
			&event.AuthorID,
			&event.AuthorName,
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
	v.Check(event.Description != "", "description", "must be provided")
	v.Check(event.ImageURL != "", "image_url", "must be provided")
}

