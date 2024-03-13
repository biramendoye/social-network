package data

import (
	"context"
	"database/sql"
	"social-network/internal/validator"
	"time"
)

type notification struct {
	ID         int64     `json:"id"`
	Content    string    `json:"content"`
	GotAt      time.Time `json:"gotat"`
	SourceId   int64     `json:"sourceid"`
	SourceType string    `json:"sourcetype"`
}

type NotificationModel struct {
	DB *sql.DB
}

func (n NotificationModel) Insert(notification *notification) error {
	query := `INSERT INTO notifications (content,gotat,sourceid,sourcetype) VALUES (?,?,?,?)`
	
	args := []interface{}{notification.Content, notification.GotAt, notification.SourceId, notification.SourceType}
	
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	
	return n.DB.QueryRowContext(ctx, query, args...).Scan(&notification.ID)
}
func ValidateNotification(v *validator.Validator, notification *notification) {
	v.Check(notification.Content != "", "content", "must be provided")
}
