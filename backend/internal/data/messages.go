package data

import (
	"context"
	"database/sql"
	"fmt"
	"time"
)

type Message struct {
	ID            int       `json:"id"`
	Body          string    `json:"body"`
	Sender        int       `json:"sender"`
	Receiver      int       `json:"receiver"`
	CreatedAt     time.Time `json:"createdat"`
	SenderName    string    `json:"sender_name"`
	SenderImage   string    `json:"sender_image"`
	ReceiverName  string    `json:"receiver_name"`
	ReceiverImage string    `json:"receiver_image"`
}

type Chat struct {
	EntityID    int64  `json:"entity"`
	Type        string `json:"type"`
	Name        string `json:"name"`
	Avatar      string `json:"avatar"`
	LastMessage string `json:"last_message"`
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

func (m MessageModel) GetGroupMessages(groupID int64) ([]*Message, error) {
	query := `
	SELECT 
		m.id, 
		m.created_at, 
		m.body, 
		m.sender,
		u.lastname,
		u.avatar 
	FROM 
		group_messages AS m 
		JOIN users AS u ON u.id = m.sender 
	WHERE m.group_id = ? 
	ORDER BY m.created_at ASC`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	rows, err := m.DB.QueryContext(ctx, query, groupID)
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
			&message.SenderName,
			&message.SenderImage,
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

func (m MessageModel) GetChatList(userID int64) ([]*Chat, error) {
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	query := `
		SELECT 
			combined_result.id,
			combined_result.name,
			combined_result.avatar,
			combined_result.type,
			private_messages.body 
		FROM (
			SELECT 
				u.id,
				u.firstname || ' ' || u.lastname AS name,
				u.avatar AS avatar,
				'USER' AS type,
				MAX(m.created_at) AS last_message_time 
			FROM users AS u
			JOIN private_messages m ON u.id = m.sender OR u.id = m.receiver 
			WHERE 
				m.sender = ? OR m.receiver = ? 
			GROUP BY u.id, u.nickname
		
			UNION ALL 
	
			SELECT 
				g.id,
				g.title AS name,
				g.image_url AS avatar,
				'GROUP' AS type,
				MAX(gm.created_at) AS last_message_time 
			FROM groups AS g 
			JOIN group_messages gm ON g.id = gm.group_id
			WHERE 
				gm.sender = ?
			GROUP BY g.id, g.title
		) combined_result  
		LEFT JOIN private_messages ON private_messages.created_at = combined_result.last_message_time 
		WHERE combined_result.id != ? 
		ORDER BY combined_result.last_message_time DESC;`

	args := []interface{}{userID, userID, userID, userID}
	rows, err := m.DB.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var chatList []*Chat

	var (
		body sql.NullString
	)
	for rows.Next() {
		var chat Chat
		err = rows.Scan(&chat.EntityID, &chat.Name, &chat.Avatar, &chat.Type, &body)
		if err != nil {
			return nil, err
		}

		chat.LastMessage = body.String
		chatList = append(chatList, &chat)
	}
	if err = rows.Err(); err != nil {
		return nil, err
	}

	return chatList, nil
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
