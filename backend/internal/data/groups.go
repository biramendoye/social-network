package data

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"social-network/internal/validator"
	"strings"
	"time"
)

type Group struct {
	ID              int64     `json:"id"`
	Title           string    `json:"title"`
	Description     string    `json:"description"`
	ImageCouverture string    `json:"group_image"`
	Status          string    `json:"status"`
	CreatedAt       time.Time `json:"createdat"`
	AdminID         int64     `json:"admin_id"`
	AdminName       string    `json:"admin_name"`
	AdminAvatar     string    `json:"admin_avatar"`
}
type Member struct {
	GroupId int
	UserId  int
	Status  string
}

type GroupModel struct {
	DB *sql.DB
}

/*
* Pour créer un groupe
 */
func (c GroupModel) Insert(group *Group) error {
	query := `
		INSERT INTO groups (title, description, image_url, admin_id) 
		VALUES (?,?,?,?) 
		RETURNING id, created_at`
	args := []interface{}{group.Title, group.Description, group.ImageCouverture, group.AdminID}
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	return c.DB.QueryRowContext(ctx, query, args...).Scan(&group.ID, &group.CreatedAt)

}

/*
* Pour s'inscrire dans un group.
* @group_id: id du group
* @user_id: l'id de l'utilisateur qui veut s'inscrire.
* @status: "invitation" si c'est l'admin du group qui fait une demande d'ajout un utilisateur ou
*          "join" si c'est l'utilisateur qui demande à rejoindre le groupe.
 */
func (f GroupModel) SendRequest(group_id, user_id int64, status string) error {
	if strings.ToLower(status) != "invitation" &&
		strings.ToLower(status) != "join" &&
		strings.ToLower(status) != "accepted" {
		return fmt.Errorf("status not valid you must use invitation or join")
	}
	query := `INSERT INTO members (group_id, user_id, status) VALUES (?,?,?)`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	args := []interface{}{group_id, user_id, status}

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

/*
* Pour accepter ou refuser une invitation.
 */
func (group GroupModel) UpdateStatus(group_id, user_id int64, status string) error {
	if strings.ToLower(status) != "accepted" && strings.ToLower(status) != "rejected" {
		return fmt.Errorf("status not valid you must use accepted or rejected")
	}

	var query string

	if status == "accepted" {
		query = `
			UPDATE members SET status = 'accepted' 
			WHERE group_id = ? AND user_id = ?`
	} else {
		query = `DELETE FROM members WHERE group_id = ? AND user_id = ? AND status != 'accepted'`
	}

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	args := []interface{}{status, group_id, user_id}

	result, err := group.DB.ExecContext(ctx, query, args...)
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
  - Liste les utilisateurs qui ont demandés à rejoindre le groupe
  - ou les utilisateurs qui sont déja membre du groupe.
  - @group_id: l'ID du group
  - @is_membre: true pour recuperer tous les utilisateurs acceptés dans le groupe et
    false pour recuperer tous les utilisateurs qui demande à rejoindre le groupe.
  - @return la liste des utilisateurs
*/
func (g GroupModel) ListDemandToJoin(group_id int64, is_membre bool) ([]User, error) {
	status := "join"
	if is_membre {
		status = "accepted"
	}
	query := fmt.Sprintf(`
	SELECT 
		users.id,
		users.firstname,
		users.lastname,
		users.avatar 
	FROM users 
	INNER JOIN members 
	ON users.id = members.user_id 
	WHERE members.status = '%s' AND members.group_id = ?`, status)

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	rows, err := g.DB.QueryContext(ctx, query, group_id)
	if err != nil {
		return nil, err
	}

	defer rows.Close()

	users := []User{}

	for rows.Next() {
		var user User

		err = rows.Scan(&user.ID, &user.FirstName, &user.LastName, &user.Avatar)
		if err != nil {
			return nil, err
		}

		users = append(users, user)
	}
	return users, nil
}

/*
* Liste tous les groupes existants.
* @return la liste des groupes
 */
func (g GroupModel) GetAllGroups() ([]Group, error) {
	query := `
	SELECT 
		groups.id,
		groups.title,
		groups.description,
		groups.created_at,
		groups.image_url AS image_couverture,
		users.id AS member_id,
		users.firstname || ' ' || users.lastname AS member_name,
		users.avatar AS member_avatar
	FROM groups 
	INNER JOIN users On groups.admin_id = users.id`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	rows, err := g.DB.QueryContext(ctx, query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	groups := []Group{}
	for rows.Next() {
		var group Group
		err = rows.Scan(
			&group.ID,
			&group.Title,
			&group.Description,
			&group.CreatedAt,
			&group.ImageCouverture,
			&group.AdminID,
			&group.AdminName,
			&group.AdminAvatar)
		if err != nil {
			return nil, err
		}

		groups = append(groups, group)
	}
	return groups, nil
}

/*
* Liste tous les groupes dans lequel se trouve un un utilisateur donné.
* @user_id: l'ID de l'utilisateur
* @return la liste des groupes
 */
func (g GroupModel) GetGroups(user_id int) ([]Group, error) {
	query := `
	SELECT 
		groups.id,
		groups.title,
		groups.description,
		groups.created_at,
		groups.image_url AS image_couverture,
		users.id AS member_id,
		users.firstname || ' ' || users.lastname AS member_name,
		users.avatar AS member_avatar, 
		members.status
	FROM groups 
	INNER JOIN users On groups.admin_id = users.id
	INNER JOIN members ON groups.id = members.group_id 
	WHERE members.user_id = ?`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	rows, err := g.DB.QueryContext(ctx, query, user_id)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	groups := []Group{}
	for rows.Next() {
		var group Group
		err = rows.Scan(
			&group.ID,
			&group.Title,
			&group.Description,
			&group.CreatedAt,
			&group.ImageCouverture,
			&group.AdminID,
			&group.AdminName,
			&group.AdminAvatar,
			&group.Status)
		if err != nil {
			return nil, err
		}

		groups = append(groups, group)
	}
	return groups, nil
}

/*
* Pour recupérer un groupe.
* @user_id: l'ID de l'utilisateur
* @return la liste des groupes
 */
func (g GroupModel) GetGroupInfo(group_id int) (Group, error) {
	query := `
	SELECT 
		groups.id,
		groups.title,
		groups.description,
		groups.created_at,
		groups.image_url AS image_couverture,
		users.id AS admin_id,
		users.firstname || ' ' || users.lastname AS admin_name,
		users.avatar AS admin_avatar
	FROM groups 
	INNER JOIN users
	On groups.admin_id = users.id
	WHERE groups.id = ?`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	var group Group
	err := g.DB.QueryRowContext(ctx, query, group_id).Scan(
		&group.ID,
		&group.Title,
		&group.Description,
		&group.CreatedAt,
		&group.ImageCouverture,
		&group.AdminID,
		&group.AdminName,
		&group.AdminAvatar)
	if err != nil {
		switch {
		case errors.Is(err, sql.ErrNoRows):
			return Group{}, ErrRecordNotFound
		default:
			return Group{}, err
		}
	}
	return group, nil
}
func (g GroupModel) GetMember(group_id, user_id int) (*Member, error) {
	query := `SELECT group_id, user_id, status from members 
			  WHERE user_id = ? AND group_id= ?`
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	var member Member
	err := g.DB.QueryRowContext(ctx, query, user_id, group_id).Scan(
		&member.GroupId,
		&member.UserId,
		&member.Status)
	if err != nil {
		switch {
		case errors.Is(err, sql.ErrNoRows):
			return nil, ErrRecordNotFound
		default:
			return nil, err
		}
	}
	return &member, nil
}

// Pour recuperer les membres d'un groupe donné
func (g GroupModel) GetMembersInfo(group_id int) ([]User, error) {
	query := `SELECT 
				users.id,
				users.firstname,
				users.lastname,
				users.avatar,
				members.status
			FROM users INNER JOIN members 
			ON users.id = members.user_id
			WHERE group_id= ?`
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	rows, err := g.DB.QueryContext(ctx, query, group_id)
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
			&user.StatusGroup,
		)
		if err != nil {
			return []User{}, err
		}

		users = append(users, user)
	}

	return users, nil
}

func ValidateGroup(v *validator.Validator, group *Group) {
	v.Check(group.Title != "", "title", "must be provided")
	v.Check(group.Description != "", "description", "must be provided")

}
