package data

import (
	"database/sql"
	"errors"
)

var (
	ErrEditConflict          = errors.New("edit conflict")
	ErrInvalidCredentials    = errors.New("invalid credentials")
	ErrRecordNotFound        = errors.New("no matching record found")
	ErrDuplicateEmail        = errors.New("duplicate email")
	ErrDuplicateUsername     = errors.New("duplicate username")
	ErrDuplicateRelationship = errors.New("two users are already in relation")
	ErrInvalidFollowerStatus = errors.New("invalid follower status")
)

type Models struct {
	Users         UserModel
	Tokens        TokenModel
	Posts         PostModel
	Followers     FollowerModel
	Comments      CommentModel
	Likes         LikeModel
	Events        EventModel
	Groups        GroupModel
	Notifications NotificationModel
	Messages      MessageModel
}

func NewModels(db *sql.DB) Models {
	return Models{
		Users:         UserModel{DB: db},
		Tokens:        TokenModel{DB: db},
		Posts:         PostModel{DB: db},
		Followers:     FollowerModel{DB: db},
		Comments:      CommentModel{DB: db},
		Likes:         LikeModel{DB: db},
		Events:        EventModel{DB: db},
		Groups:        GroupModel{DB: db},
		Notifications: NotificationModel{DB: db},
		Messages:      MessageModel{DB: db},
	}
}
