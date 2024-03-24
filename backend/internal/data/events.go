package data

import (
	"context"
	"database/sql"
	"errors"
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
	GroupID      int64     `json:"group_id"`
	AuthorAvatar string    `json:"image_author"`
	Status       string    `json:"status"`
}
type EventModel struct {
	DB *sql.DB
}

func (c EventModel) Insert(event *Event) error {
	query := `
		INSERT INTO events (title, description, image_url, user_id, group_id, date_event) 
		VALUES (?,?,?,?,?,?) 
		RETURNING id`
	args := []interface{}{event.Title, event.Description, event.ImageURL, event.AuthorID, event.GroupID, event.CreatedAt}
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	return c.DB.QueryRowContext(ctx, query, args...).Scan(&event.ID)
}
func (c CommentModel) ListEvent(group_id int) ([]Event, error) {
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	query := `SELECT 
				events.id,
				events.title,
				events.image_url,
				events.group_id,
				events.date_event,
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
			&event.AuthorAvatar)
		if err != nil {
			log.Fatal(err)
			return []Event{}, err
		}
		listEvent = append(listEvent, event)
	}
	return listEvent, nil
}

/*
* Pour participer à un evenement.
* @event_id: id de l'event
* @user_id: l'id de l'utilisateur qui veut participer à l'event.
* @status: true pour participer et false le cas contraire.
 */
func (e EventModel) Participate(event_id, user_id int64, going bool) error {
	status := "going"
	if !going {
		status = "not_going"
	}
	query := `INSERT INTO participations (event_id, user_id, status) VALUES (?,?,?)`
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	args := []interface{}{event_id, user_id, status}

	result, err := e.DB.ExecContext(ctx, query, args...)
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

/*
* Pour recupérer un groupe.
* @user_id: l'ID de l'utilisateur
* @return la liste des groupes
 */
func (e EventModel) GetEventInfo(event_id int) (Event, error) {
	query := `
	SELECT 
		events.id,
		events.title,
		events.description,
		events.date_event,
		events.image_url AS image_couverture,
		users.id AS user_id,
		users.firstname || ' ' || users.lastname AS admin_name,
		users.avatar AS admin_avatar
	FROM events
	INNER JOIN users
	On events.user_id = users.id
	WHERE events.id = ?`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	var event Event
	err := e.DB.QueryRowContext(ctx, query, event_id).Scan(
		&event.ID,
		&event.Title,
		&event.Description,
		&event.CreatedAt,
		&event.ImageURL,
		&event.AuthorID,
		&event.AuthorName,
		&event.AuthorAvatar)
	if err != nil {
		switch {
		case errors.Is(err, sql.ErrNoRows):
			return Event{}, ErrRecordNotFound
		default:
			return Event{}, err
		}
	}
	return event, nil
}

// Pour recuperer les membres d'un groupe donné
func (e EventModel) GetParticipantInfo(event_id int) ([]User, error) {
	query := `SELECT 
				users.id,
				users.firstname,
				users.lastname,
				users.avatar,
				participations.status
			FROM users INNER JOIN participations 
			ON users.id = participations.user_id
			WHERE events_id= ? AND status="yes"`
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	rows, err := e.DB.QueryContext(ctx, query, event_id)
	if err != nil {
		return []User{}, err
	}
	users := []User{}
	for rows.Next() {
		var user User
		err := rows.Scan(
			&user.ID,
			&user.FirstName,
			&user.LastName,
			&user.Avatar,
			&user.StatusEvent,
		)
		if err != nil {
			return []User{}, err
		}

		users = append(users, user)
	}

	return users, nil
}

/*
* Liste tous les events pour un groupe donné.
* @group_id: l'ID du groupe
* @return la liste des events
 */
func (e GroupModel) GetEvents(group_id int) ([]Event, error) {
	query := `
	SELECT 
		events.id,
		events.title,
		events.description,
		events.date_event,
		events.image_url AS image_couverture,
		users.id AS user_id,
		users.firstname || ' ' || users.lastname AS creator_event_name,
		users.avatar AS creator_event_avatar,
	FROM events 
	INNER JOIN users On events.user_id = users.id
	WHERE events.group_id = ?`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	rows, err := e.DB.QueryContext(ctx, query, group_id)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	events := []Event{}
	for rows.Next() {
		var event Event
		err = rows.Scan(
			&event.ID,
			&event.Title,
			&event.Description,
			&event.CreatedAt,
			&event.ImageURL,
			&event.AuthorID,
			&event.AuthorName,
			&event.AuthorAvatar)
		if err != nil {
			return nil, err
		}

		events = append(events, event)
	}
	return events, nil
}

func ValidateEvent(v *validator.Validator, event *Event) {
	v.Check(event.Title != "", "title", "must be provided")
	v.Check(event.Description != "", "description", "must be provided")
}
