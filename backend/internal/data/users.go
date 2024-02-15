package data

import (
	"context"
	"database/sql"
	"errors"
	"social-network/internal/validator"
	"time"
)

type User struct {
	ID          int64
	Email       string
	Password    string
	FirstName   string
	LastName    string
	DateOfBirth time.Time
	Avatar      string
	Nickname    string
	Bio         string
	CreatedAt   time.Time
}

type UserModel struct {
	DB *sql.DB
}

func (u UserModel) Insert(user *User) error {
	pwdHash, err := hashPassword(user.Password)
	if err != nil {
		return err
	}

	query := `INSERT INTO users 
	(email,password_hash,firstname,lastname,date_of_birth,avatar,nickname,bio) 
	VALUES (?,?,?,?,?,?,?,?) 
	RETURNING id, created_at`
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

	err = u.DB.QueryRowContext(ctx, query, args...).Scan(&user.ID, &user.CreatedAt)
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

func (u UserModel) GetUserByEmail(email string) (*User, error) {
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	var user User

	query := `SELECT * FROM users WHERE email = $1`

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

func ValidateUser(v *validator.Validator, user *User) {
	v.Check(user.FirstName != "", "firstname", "must be provided")

	v.Check(user.LastName != "", "lastname", "must be provided")

	v.Check(user.DateOfBirth.IsZero(), "date of birth", "must be provided")

	v.Check(user.Email != "", "email", "must be provided")
	v.Check(validator.Matches(user.Email, validator.EmailRX), "email", "must be a valid email address")

	if user.Password != "" {
		v.Check(user.Password != "", "password", "must be provided")
		v.Check(len(user.Password) >= 8, "password", "must be at least 8 bytes long")
		v.Check(len(user.Password) <= 72, "password", "must not be more than 72 bytes long")
	}
}
