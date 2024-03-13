package data

import (
	"context"
	"database/sql"
	"fmt"
	"time"
)

type Message struct {
	ID            int64     `json:"id"`
	Body          string    `json:"body"`
	Sender        int64     `json:"sender"`
	Receiver      int64     `json:"receiver"`
	CreatedAt     time.Time `json:"createdat"`
	SenderName    string    `json:"sender_name"`
	SenderImage   string    `json:"sender_image"`
	ReceiverName  string    `json:"receiver_name"`
	ReceiverImage string    `json:"receiver_image"`
}

type MessageModel struct {
	DB *sql.DB
}

func (m MessageModel) Insert(message *Message, messageType string) error {
	var query string

	if messageType == "group" {
		query = `
			INSERT INTO group_messages (body, sender, group_id) 
			VALUES (?,?,?) 
			RETURNING id, created_at`
	}

	if messageType == "private" {
		query = `
			INSERT INTO private_messages (body, sender, receiver) 
			VALUES (?,?,?) 
			RETURNING id, created_at`
	}

	args := []interface{}{message.Body, message.Sender, message.Receiver}

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	return m.DB.QueryRowContext(ctx, query, args...).Scan(&message.ID, &message.CreatedAt)
}

func (m MessageModel) GetPrivateMessages(sender, receiver int64) ([]*Message, error) {
	query := `
	SELECT 
		m.id, 
		m.created_at, 
		m.body, 
		m.sender, 
		m.receiver, 
		Us.lastname,
		Us.avatar,
		Ur.lastname,
		Ur.avatar 
	FROM 
		private_messages AS m 
		LEFT JOIN users AS Us ON Us.id = m.sender 
		LEFT JOIN users AS Ur ON Ur.id = m.receiver 
	WHERE 
		(m.sender = ? AND m.receiver = ?) 
		OR 
		(m.sender = ? AND m.receiver = ?) 
	ORDER BY m.created_at`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	args := []interface{}{sender, receiver, receiver, sender}

	rows, err := m.DB.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	messages := []*Message{}

	for rows.Next() {
		var message Message
		err := rows.Scan(
			&message.ID,
			&message.CreatedAt,
			&message.Body,
			&message.Sender,
			&message.Receiver,
			&message.SenderName,
			&message.SenderImage,
			&message.ReceiverName,
			&message.ReceiverImage,
		)
		if err != nil {
			return nil, err
		}
		messages = append(messages, &message)
	}
	if err = rows.Err(); err != nil {
		return nil, err
	}
	return messages, nil
}

func (m MessageModel) GetGroupMessages(sender, receiver int64) ([]*Message, error) {
	query := `
	SELECT 
		m.id, 
		m.created_at, 
		m.body, 
		m.sender, 
		m.receiver, 
		u.lastname,
		u.avatar,
		g.title,
		g.image_url 
	FROM 
		group_messages AS m 
		LEFT JOIN users AS u ON u.id = m.sender 
		LEFT JOIN groups AS g ON g.id = m.group_id 
	WHERE 
		(m.sender = ? AND m.group_id = ?) 
		OR 
		(m.sender = ? AND m.group_id = ?) 
	ORDER BY m.created_at`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	args := []interface{}{sender, receiver, receiver, sender}

	rows, err := m.DB.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	messages := []*Message{}

	for rows.Next() {
		var message Message
		err := rows.Scan(
			&message.ID,
			&message.CreatedAt,
			&message.Body,
			&message.Sender,
			&message.Receiver,
			&message.SenderName,
			&message.SenderImage,
			&message.ReceiverName,
			&message.ReceiverImage,
		)
		if err != nil {
			return nil, err
		}
		messages = append(messages, &message)
	}
	if err = rows.Err(); err != nil {
		return nil, err
	}
	return messages, nil
}

func (m MessageModel) ListUsers(userID int64) ([]*User, error) {
	query := ``

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	rows, err := m.DB.QueryContext(ctx, query)
	if err != nil {
		return nil, err
	}

	users := []*User{}

	for rows.Next() {
		var user User
		err := rows.Scan(&user.ID, &user.Nickname, &user.Avatar)
		if err != nil {
			return nil, err
		}
		users = append(users, &user)
	}

	if err = rows.Err(); err != nil {
		return nil, err
	}

	return users, nil
}

func (m MessageModel) ListGroups(groudID int64) ([]*Group, error) {
	query := ``

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	rows, err := m.DB.QueryContext(ctx, query)
	if err != nil {
		return nil, err
	}

	groups := []*Group{}

	for rows.Next() {
		var group Group
		err := rows.Scan(&group.ID, &group.Title, &group.ImageCouverture)
		if err != nil {
			return nil, err
		}
		groups = append(groups, &group)
	}

	if err = rows.Err(); err != nil {
		return nil, err
	}

	return groups, nil
}

func (m MessageModel) UsersAndGroups() {
	query := `
		SELECT id, name, last_message_time
		FROM (
			SELECT 
				u.id,
				u.nickname AS name,
				MAX(m.created_at) AS last_message_time
			FROM users AS u
			JOIN private_messages m ON u.id = m.sender OR u.id = m.receiver 
			WHERE 
				m.sender = ? OR m.receiver = ? 
			GROUP BY u.id, u.nickname
		
			UNION ALL 
	
			SELECT 
				g.id,
				g.name, 
				MAX(gm.created_at) AS last_message_time
			FROM groups g 
			JOIN group_messages gm ON g.id = gm.group_id
			WHERE 
				gm.sender_id = ?
			GROUP BY g.id, g.name
		) combined_result
		ORDER BY last_message_time DESC;`

	fmt.Println(query)
}

func (m MessageModel) MostActiveGroups() {
	query := `
		SELECT 
			u.id,
			u.nickname,
			COUNT(m.id) AS num_messages 
		FROM groups g 
		JOIN group_messages gm ON g.id = gm.group_id 
		GROUP BY g.id, g.name 
		ORDER BY num_messages DESC`

	fmt.Println(query)
}
