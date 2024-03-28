package data

import (
	"context"
	"database/sql"
	"time"
)

const (
	NotificationTypeGroupMessage    = "a new message has been posted in "
	NotificationTypeGroupInvite     = "you're invited to join a group"
	NotificationTypeGroupJoin       = "a user request to join"
	NotificationTypeFriendRequest   = "you have a new friend request"
	NotificationTypeGroupEvent      = "a new event is available on "
	NotificationProfileStatusChange = "your profile is now private"
)

type Notification struct {
	ID        int64     `json:"id"`
	Content   string    `json:"content"`
	Type      string    `json:"type"`
	CreatedAt time.Time `json:"createdat"`
	UserId    int64     `json:"user_id"`
	IsRead    int       `json:"read"`
}
type NotificationModel struct {
	DB *sql.DB
}

func (n NotificationModel) Insert(notification *Notification) error {
	query := `
		INSERT INTO notifications 
		(user_id,type,body) 
		VALUES (?,?,?) 
		RETURNING id, created_at,`

	args := []interface{}{
		notification.UserId,
		notification.Type,
		notification.Content,
	}

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	return n.DB.QueryRowContext(ctx, query, args...).Scan(&notification.ID, &notification.CreatedAt)
}

func (n NotificationModel) UnreadUserNotifications(userID int64) ([]Notification, error) {
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	query := `
		SELECT 
			n.id,
			n.body,
			n.user_id,
			n.created_at 
		FROM notifications AS n 
		WHERE 
			user_id = ? 
			AND 
			read = 1 
		LIMIT 10
		`
	rows, err := n.DB.QueryContext(ctx, query, userID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	notifications := []Notification{}

	for rows.Next() {
		var notification Notification

		err = rows.Scan(
			&notification.ID,
			&notification.Content,
			&notification.UserId,
			&notification.CreatedAt,
		)
		if err != nil {
			return nil, err
		}

		notifications = append(notifications, notification)
	}

	if err = rows.Err(); err != nil {
		return nil, err
	}

	return notifications, nil
}

func (n NotificationModel) UpdateNotificationStatus(notificationID int64) error {
	query := `
		UPDATE 
			notifications 
		SET read = 1 
		WHERE id = ? AND read = 0`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	result, err := n.DB.ExecContext(ctx, query, notificationID)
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
