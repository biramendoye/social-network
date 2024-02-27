package data

import (
	"context"
	"database/sql"
)

type Follower struct {
	Status string `json:"status"`
	Name   string `json:"name"`
	ID     int64  `json:"id"`
}

type FollowerModel struct {
	DB *sql.DB
}

func (f FollowerModel) SendRequest(initiator, target int) error {
	query := `INSERT INTO followers (initiator_id,target_id) VALUES (?,?)`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	args := []interface{}{initiator, target}

	_, err := f.DB.ExecContext(ctx, query, args...)
	return err
}

// update the friendship status
func (f FollowerModel) UpdateStatus(initiator, target int) error {
	query := `
		UPDATE 
			followers SET status = 'accepted' 
		WHERE initiator_id = ? AND target_id = ?`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	args := []interface{}{initiator, target}

	_, err := f.DB.ExecContext(ctx, query, args...)
	return err
}

// list of persons followed by the user
func (f FollowerModel) ListFollowers(userID int) ([]*Follower, error) {
	query := `
		SELECT 
			followers.target_id,
			users.firstname || ' ' || users.lastname AS full_name,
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

		err = rows.Scan(&follower.ID, &follower.Name, &follower.Status)
		if err != nil {
			return nil, err
		}

		followers = append(followers, &follower)
	}

	return followers, nil
}

// list of persons who follows the user
func (f FollowerModel) ListFollowees(userID int) ([]*Follower, error) {
	query := `
		SELECT 
			followers.initiator_id,
			users.firstname || ' ' || users.lastname AS full_name,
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

		err = rows.Scan(&follower.ID, &follower.Name, &follower.Status)
		if err != nil {
			return nil, err
		}

		followers = append(followers, &follower)
	}

	return followers, nil
}

func (f FollowerModel) UnFollow(initiator, target int) error {
	query := `
		DELETE 
		FROM followers 
		WHERE initiator_id = ? AND target_id = ?`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	args := []interface{}{initiator, target}

	_, err := f.DB.ExecContext(ctx, query, args...)
	return err
}
