package data

import (
	"context"
	"database/sql"
	"social-network/internal/validator"
)

type Follower struct {
	Status string `json:"status"`
	Name   string `json:"name"`
	ID     int64  `json:"id"`
	Avatar string `json:"avatar"`
}

type FollowerModel struct {
	DB *sql.DB
}

// SendRequest add a new friendship between the user who initiate the request and the target  user.
// If the target user profile is public the friendship is definitely accept.
// Otherwise the target user must "accept" or "decline" the request
func (f FollowerModel) SendRequest(initiator, target int64, targetUserProfileStatus string) error {
	var friendshipStatus string

	query := `
		INSERT INTO followers (initiator_id,target_id,status) 
		SELECT ?, users.id, ? FROM users WHERE users.id = ?`

	if targetUserProfileStatus == "public" {
		friendshipStatus = "accepted"
	} else {
		friendshipStatus = "pending"
	}

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	args := []interface{}{initiator, friendshipStatus, target}

	result, err := f.DB.ExecContext(ctx, query, args...)
	if err != nil {
		switch {
		case err.Error() == "UNIQUE constraint failed: followers.initiator_id, followers.target_id":
			return ErrDuplicateRelationship
		default:
			return err
		}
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

// UpdateStatus update the friendship status when the user accept or reject
func (f FollowerModel) UpdateStatus(initiator, target int64, status string) error {
	var query string

	if status == "accepted" {
		query = `UPDATE followers 
			SET status = 'accepted'  
			WHERE initiator_id = ? AND target_id = ? AND status = 'pending'`
	} else {
		query = `DELETE FROM followers 
			WHERE initiator_id = ? AND target_id = ? AND status = 'pending'`
	}

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	args := []interface{}{initiator, target}

	result, err := f.DB.ExecContext(ctx, query, args...)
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

// ListFollowingUsers generate the list of users that you, as the account owner, choose to follow
func (f FollowerModel) ListFollowers(userID int64) ([]*Follower, error) {
	query := `
		SELECT 
			followers.target_id,
			users.firstname || ' ' || users.lastname AS full_name,
			users.avatar,
			followers.status 
		FROM followers 
		JOIN users 
		ON followers.target_id = users.id 
		WHERE followers.status = 'accepted' AND followers.initiator_id = ?`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	rows, err := f.DB.QueryContext(ctx, query, userID)
	if err != nil {
		return nil, err
	}

	defer rows.Close()

	followers := []*Follower{}

	for rows.Next() {
		var follower Follower

		err = rows.Scan(&follower.ID, &follower.Name, &follower.Avatar, &follower.Status)
		if err != nil {
			return nil, err
		}

		followers = append(followers, &follower)
	}

	return followers, nil
}

// ListFollowers get the users who follow your account
func (f FollowerModel) ListFollowingUsers(userID int64) ([]*Follower, error) {
	query := `
		SELECT 
			followers.initiator_id,
			users.firstname || ' ' || users.lastname AS full_name,
			users.avatar,
			followers.status 
		FROM followers 
		JOIN users 
		ON followers.initiator_id = users.id 
		WHERE followers.status = 'accepted' AND followers.target_id = ?`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	rows, err := f.DB.QueryContext(ctx, query, userID)
	if err != nil {
		return nil, err
	}

	defer rows.Close()

	followers := []*Follower{}

	for rows.Next() {
		var follower Follower

		err = rows.Scan(&follower.ID, &follower.Name, &follower.Avatar, &follower.Status)
		if err != nil {
			return nil, err
		}

		followers = append(followers, &follower)
	}

	return followers, nil
}

// UnFollow unfollow a user you have to follow earlier
func (f FollowerModel) UnFollow(initiator, target int64) error {
	query := `
		DELETE 
		FROM followers 
		WHERE initiator_id = ? AND target_id = ? AND status = 'accepted'`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	args := []interface{}{initiator, target}

	result, err := f.DB.ExecContext(ctx, query, args...)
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

func ValidateFollower(v *validator.Validator, initiator, target int64) {
	v.Check(initiator != target, "follower", "cannot follow yourself")
}

func (f FollowerModel) GetPendingRequests(userID int64) ([]*Follower, error) {
	query := `
		SELECT 
			followers.initiator_id,
			users.firstname || ' ' || users.lastname AS full_name,
			users.avatar 
		FROM followers 
		JOIN users 
		ON followers.initiator_id = users.id 
		WHERE followers.status = 'pending' AND followers.target_id = ?`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	rows, err := f.DB.QueryContext(ctx, query, userID)
	if err != nil {
		return nil, err
	}

	defer rows.Close()

	followers := []*Follower{}

	for rows.Next() {
		var follower Follower

		err = rows.Scan(&follower.ID, &follower.Name, &follower.Avatar)
		if err != nil {
			return nil, err
		}

		followers = append(followers, &follower)
	}

	return followers, nil
}

func (f FollowerModel) IsFollower(initiator, target int64) (bool, error) {
	query := `
		SELECT EXISTS(
			SELECT 
			1
			FROM followers 
			WHERE 
				followers.status = 'accepted' 
				AND (
					(followers.initiator_id = ? AND followers.target_id = ?) 
					OR 
					(followers.initiator_id = ? AND followers.target_id = ?)
				)
		)`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	var exists bool
	args := []interface{}{initiator, target, target, initiator}

	err := f.DB.QueryRowContext(ctx, query, args...).Scan(&exists)
	if err != nil {
		return false, err
	}

	return exists, nil
}

func (f FollowerModel) AllFriends(userID int64) ([]*Chat, error) {
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	query := `
		SELECT 
			followers.initiator_id,
			users.firstname || ' ' || users.lastname AS full_name,
			users.avatar,
			'USER' AS type 
		FROM followers 
		JOIN users 
		ON followers.initiator_id = users.id 
		WHERE followers.status = 'accepted' AND followers.target_id = ? 

		UNION 

		SELECT 
			followers.target_id,
			users.firstname || ' ' || users.lastname AS full_name,
			users.avatar,
			'USER' AS type 
		FROM followers 
		JOIN users 
		ON followers.target_id = users.id 
		WHERE followers.status = 'accepted' AND followers.initiator_id = ?`

	args := []interface{}{userID, userID}
	rows, err := f.DB.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, err
	}

	var chatList []*Chat

	for rows.Next() {
		var chat Chat
		err = rows.Scan(&chat.EntityID, &chat.Name, &chat.Avatar, &chat.Type)
		if err != nil {
			return nil, err
		}

		chatList = append(chatList, &chat)
	}
	if err = rows.Err(); err != nil {
		return nil, err
	}

	return chatList, nil
}
