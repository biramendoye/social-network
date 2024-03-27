package data

import (
	"context"
	"crypto/sha256"
	"database/sql"
	"errors"
	"social-network/internal/validator"
	"time"
)

type User struct {
	ID            int64     `json:"id"`
	Email         string    `json:"email"`
	Password      string    `json:"-"`
	FirstName     string    `json:"firstname"`
	LastName      string    `json:"lastname"`
	DateOfBirth   time.Time `json:"dob"`
	Avatar        string    `json:"avatar"`
	Nickname      string    `json:"nickname"`
	Bio           string    `json:"bio"`
	ProfileStatus string    `json:"status"`
	OnlineStatus  int       `json:"isonline"`
	CreatedAt     time.Time `json:"createdat"`
	StatusGroup   string    `json:"statusgroup"`
	StatusEvent   string    `json:"statusevent"`
	// Relationship will help us to know the relationship between two users
	Relationship string `json:"relationship"`
}

var AnonymousUser = &User{}

func (u *User) IsAnonymous() bool {
	return u == AnonymousUser
}

type UserModel struct {
	DB *sql.DB
}

// Insert creates a new user row into the database
func (u UserModel) Insert(user *User) error {
	pwdHash, err := HashPassword(user.Password)
	if err != nil {
		return err
	}

	query := `INSERT INTO users 
	(email,password_hash,firstname,lastname,date_of_birth,avatar,nickname,bio) 
	VALUES (?,?,?,?,?,?,?,?) 
	RETURNING id, created_at, profile_status`
	args := []interface{}{
		user.Email,
		string(pwdHash),
		user.FirstName,
		user.LastName,
		user.DateOfBirth,
		user.Avatar,
		user.Nickname,
		user.Bio,
	}

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	err = u.DB.QueryRowContext(ctx, query, args...).Scan(&user.ID, &user.CreatedAt, &user.ProfileStatus)
	if err != nil {
		switch {
		case err.Error() == "UNIQUE constraint failed: users.email":
			return ErrDuplicateEmail
		case err.Error() == "UNIQUE constraint failed: users.nickname":
			return ErrDuplicateUsername
		default:
			return err
		}
	}

	return nil
}

// GetUserByEmail find a user with a corresponding email
func (u UserModel) GetUserByEmail(email string) (*User, error) {
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	var user User

	query := `
	SELECT 
		id,
		email,
		password_hash,
		firstname,
		lastname,
		date_of_birth,
		avatar,
		nickname,
		bio,
		profile_status,
		isonline,
		created_at 
	FROM users 
	WHERE email = ?`

	err := u.DB.QueryRowContext(ctx, query, email).Scan(
		&user.ID,
		&user.Email,
		&user.Password,
		&user.FirstName,
		&user.LastName,
		&user.DateOfBirth,
		&user.Avatar,
		&user.Nickname,
		&user.Bio,
		&user.ProfileStatus,
		&user.OnlineStatus,
		&user.CreatedAt,
	)

	if err != nil {
		switch {
		case errors.Is(err, sql.ErrNoRows):
			return nil, ErrRecordNotFound
		default:
			return nil, err
		}
	}

	return &user, nil
}

// GetUserByID find a user identified with a specific ID
func (u UserModel) GetUserByID(id int) (*User, error) {
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	var user User

	query := `
	SELECT
		id,
		email,
		password_hash,
		firstname,
		lastname,
		date_of_birth,
		avatar,
		nickname,
		bio,
		profile_status,
		isonline,
		created_at
	FROM users
	WHERE id = ?`

	err := u.DB.QueryRowContext(ctx, query, id).Scan(
		&user.ID,
		&user.Email,
		&user.Password,
		&user.FirstName,
		&user.LastName,
		&user.DateOfBirth,
		&user.Avatar,
		&user.Nickname,
		&user.Bio,
		&user.ProfileStatus,
		&user.OnlineStatus,
		&user.CreatedAt,
	)

	if err != nil {
		switch {
		case errors.Is(err, sql.ErrNoRows):
			return nil, ErrRecordNotFound
		default:
			return nil, err
		}
	}

	return &user, nil
}

// GetForToken retrieve the details of the user associated with a particular activation token
func (u UserModel) GetForToken(tokenPlaintext string) (*User, error) {
	tokenHash := sha256.Sum256([]byte(tokenPlaintext))

	query := `
	SELECT 
		users.id,
		users.email,
		users.password_hash,
		users.firstname,
		users.lastname,
		users.date_of_birth,
		users.avatar,
		users.nickname,
		users.bio,
		users.profile_status,
		users.isonline,
		users.created_at 
	FROM users 
	INNER JOIN tokens 
	ON users.id = tokens.user_id 
	WHERE tokens.hash = ? AND tokens.expiry > ?`

	args := []interface{}{tokenHash[:], time.Now()}

	var user User
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	err := u.DB.QueryRowContext(ctx, query, args...).Scan(
		&user.ID,
		&user.Email,
		&user.Password,
		&user.FirstName,
		&user.LastName,
		&user.DateOfBirth,
		&user.Avatar,
		&user.Nickname,
		&user.Bio,
		&user.ProfileStatus,
		&user.OnlineStatus,
		&user.CreatedAt,
	)
	if err != nil {
		switch {
		case errors.Is(err, sql.ErrNoRows):
			return nil, ErrRecordNotFound
		default:
			return nil, err
		}
	}

	return &user, nil
}

// ListUsers gets all users categorized with their relation with a user identified by userID
func (u UserModel) ListUsers(userID int64) ([]*User, error) {
	query := `
	SELECT distinct 
	relationship,
    id,
	email,
	firstname,
	lastname,
	date_of_birth,
	avatar,
	nickname,
	bio,
	profile_status,
	isonline  
FROM (
    SELECT DISTINCT 
		IIF(f.initiator_id = ?, 'following', 'is following' ) AS relationship,
        u.id,
        u.email,
        u.firstname,
        u.lastname,
        u.date_of_birth,
        u.avatar,
        u.nickname,
        u.bio,
        u.profile_status,
        u.isonline 
        FROM users AS u 
        JOIN followers AS f 
        ON f.initiator_id = u.id OR f.target_id = u.id
        WHERE 
            (f.initiator_id = ? OR f.target_id = ?)
            AND 
            u.id != ? 
			AND 
			f.status = 'accepted'

    UNION ALL

    SELECT DISTINCT 
		'follow' AS relationship,
        u.id,
        u.email,
        u.firstname,
        u.lastname,
        u.date_of_birth,
        u.avatar,
        u.nickname,
        u.bio,
        u.profile_status,
        u.isonline 
        FROM users AS u 
    WHERE u.id NOT IN(
        SELECT u.id 
        FROM users AS u
        JOIN followers AS f 
        ON f.initiator_id = u.id OR f.target_id = u.id 
		WHERE f.initiator_id IS NULL AND f.target_id IS NULL
    )
    AND u.id != ?
) AS results
ORDER BY firstname,lastname`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	args := []interface{}{userID, userID, userID, userID, userID, userID, userID}

	rows, err := u.DB.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	users := []*User{}

	uniqueVal := map[int64]struct{}{}

	for rows.Next() {
		var user User
		err := rows.Scan(
			&user.Relationship,
			&user.ID,
			&user.Email,
			&user.FirstName,
			&user.LastName,
			&user.DateOfBirth,
			&user.Avatar,
			&user.Nickname,
			&user.Bio,
			&user.ProfileStatus,
			&user.OnlineStatus,
		)
		if err != nil {
			return nil, err
		}

		if _, ok := uniqueVal[user.ID]; !ok {
			users = append(users, &user)

			uniqueVal[user.ID] = struct{}{}
		}

	}

	if err = rows.Err(); err != nil {
		return nil, err
	}

	return users, nil
}

func (u UserModel) GetAllUsers() ([]User, error) {
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	query := `
	SELECT 
		id,
		firstname,
		lastname,
		avatar
	FROM users`

	rows, err := u.DB.QueryContext(ctx, query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	users := []User{}

	for rows.Next() {
		var user User
		err := rows.Scan(
			&user.ID,
			&user.FirstName,
			&user.LastName,
			&user.Avatar,
		)
		if err != nil {
			return nil, err
		}

		users = append(users, user)
	}

	if err = rows.Err(); err != nil {
		return nil, err
	}

	return users, nil

}

func ValidateUser(v *validator.Validator, user *User) {
	v.Check(user.FirstName != "", "firstname", "must be provided")

	v.Check(user.LastName != "", "lastname", "must be provided")

	year := user.DateOfBirth.Year()
	v.Check(year != 1, "date of birth", "must be provided with the format yyyy-mm-dd")
	v.Check(year >= 1960, "date of birth", "must born after 1960")
	v.Check(year <= time.Now().Year()-18, "date of birth", "you must have 18 years old")

	v.Check(user.Email != "", "email", "must be provided")
	v.Check(validator.Matches(user.Email, validator.EmailRX), "email", "must be a valid email address")

	if user.Password != "" {
		v.Check(user.Password != "", "password", "must be provided")
		v.Check(len(user.Password) >= 8, "password", "must be at least 8 bytes long")
		v.Check(len(user.Password) <= 72, "password", "must not be more than 72 bytes long")
	}
}

// UpdateProfile updates the status of the profile
func (u UserModel) UpdateProfile(user *User) error {
	query := `
	UPDATE users SET profile_status = ? 
	WHERE id = ?`

	args := []interface{}{
		user.ProfileStatus,
		user.ID,
	}

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	result, err := u.DB.ExecContext(ctx, query, args...)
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
