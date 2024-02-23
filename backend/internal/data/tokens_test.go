package data

import (
	"testing"
	"time"
)

func Test_generateToken(t *testing.T) {
	userID := int64(12345)
	ttl := 1 * time.Hour

	got, err := generateToken(userID, ttl)
	if err != nil {
		t.Errorf("generateToken() error = %v", err)
	}

	if got.UserID != userID {
		t.Errorf("Expected UserID %v, got %v", userID, got.UserID)
	}

	if got.Plaintext == "" || got.Hash == nil {
		t.Error("Expected Plaintext | Hash to be non-empty")
	}

	if len(got.Plaintext) != 26 {
		t.Errorf("Expected Plaintext length to be 26 : [got : %v]", len(got.Plaintext))
	}
}
