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
	ErrInvalidFollowerStatus = errors.New("invalid follower status")
)

type Models struct {
	Users     UserModel
	Tokens    TokenModel
	Posts     PostModel
	Followers FollowerModel
<<<<<<< HEAD
	Groups    GroupModel
=======
	Comments  CommentModel
	Likes     LikeModel
>>>>>>> bindoye
}

func NewModels(db *sql.DB) Models {
	return Models{
		Users:     UserModel{DB: db},
		Tokens:    TokenModel{DB: db},
		Posts:     PostModel{DB: db},
		Followers: FollowerModel{DB: db},
<<<<<<< HEAD
		Groups:    GroupModel{DB: db},
=======
		Comments:  CommentModel{DB: db},
		Likes:     LikeModel{DB: db},
>>>>>>> bindoye
	}
}
