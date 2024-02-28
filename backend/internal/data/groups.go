package data

import (
	"context"
	"database/sql"
	"time"
)

type Group struct {
	ID          int64     `json:"id"`
	Name        string    `json:"name"`
	Description string    `json:"description"`
	CreatedAt   time.Time `json:"createdat"`
	Admin       int64     `json:"admin"`
}

type GroupModel struct {
	DB *sql.DB
}

func (g GroupModel) Insert(group *Group) error {

	query := `INSERT INTO groups (name,description, creator) VALUES (?,?,?) RETURNING id, created_at`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	err := g.DB.QueryRowContext(ctx, query, group.Name, group.Description, group.Admin).Scan(&group.ID, &group.CreatedAt)
	if err != nil {
		return err
	}

	query = `INSERT INTO group_memberships(group_id,member_id) VALUES (?,?)`
	result, err := g.DB.ExecContext(ctx, query, group.ID, group.Admin)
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
