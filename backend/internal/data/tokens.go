package data

import (
	"context"
	"crypto/sha256"
	"database/sql"
	"social-network/internal/validator"
	"time"

	"github.com/gofrs/uuid"
)

// Token define a struct to hold the data for an individual token
type Token struct {
	Plaintext string    `json:"token"`
	Hash      string    `json:"-"`
	UserID    int64     `json:"-"`
	Expiry    time.Time `json:"expiry"`
}

func generateToken(userID int64, ttl time.Duration) (*Token, error) {
	token := &Token{
		UserID: userID,
		Expiry: time.Now().Add(ttl),
	}

	uuid, err := uuid.NewV7()
	if err != nil {
		return nil, err
	}

	token.Plaintext = uuid.String()
	hash := sha256.Sum256([]byte(token.Plaintext))
	token.Hash = string(hash[:])
	return token, nil
}

func ValidateTokenPlaintext(v *validator.Validator, tokenPlaintext string) {
	v.Check(tokenPlaintext != "", "token", "must be provided")
	v.Check(len(tokenPlaintext) == 36, "token", "must be 36 bytes long")
}

type TokenModel struct {
	DB *sql.DB
}

func (m TokenModel) New(userID int64, ttl time.Duration) (*Token, error) {
	token, err := generateToken(userID, ttl)
	if err != nil {
		return nil, err
	}
	err = m.Insert(token)
	return token, err
}

func (m TokenModel) Insert(token *Token) error {
	query := `INSERT INTO tokens (token_hash, user_id, expiry) VALUES (?,?,?)`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	args := []interface{}{token.Hash, token.UserID, token.Expiry}
	_, err := m.DB.ExecContext(ctx, query, args...)
	return err
}

func (m TokenModel) DeleteAllForUser(scope string, userID int64) error {
	query := `DELETE FROM tokens WHERE user_id = ?`

	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()

	_, err := m.DB.ExecContext(ctx, query, userID)
	return err
}
