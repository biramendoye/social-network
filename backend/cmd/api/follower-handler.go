package main

import (
	"errors"
	"log/slog"
	"net/http"
	"social-network/internal/data"
	"social-network/internal/validator"
	"strings"

	"github.com/gorilla/websocket"
)

func (app *application) requestFriendshipHandler(w http.ResponseWriter, r *http.Request) {
	var input struct {
		FollowerID     int64  `json:"follower"`
		FollowerStatus string `json:"status"`
	}

	err := app.readJSON(w, r, &input)
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}

	user := app.contextGetUser(r)

	v := validator.New()
	if data.ValidateFollower(v, user.ID, input.FollowerID); !v.Valid() {
		app.failedValidationResponse(w, r, v.Errors)
		return
	}

	err = app.models.Followers.SendRequest(user.ID, input.FollowerID, input.FollowerStatus)
	if err != nil {
		switch {
		case errors.Is(err, data.ErrRecordNotFound):
			app.notFoundResponse(w, r)
		case errors.Is(err, data.ErrDuplicateRelationship):
			app.badRequestResponse(w, r, err)
		default:
			app.serverErrorResponse(w, r, err)
		}
		return
	}

	err = app.models.Followers.SendRequest(input.FollowerID, user.ID, input.FollowerStatus)
	if err != nil {
		switch {
		case errors.Is(err, data.ErrRecordNotFound):
			app.notFoundResponse(w, r)
		case errors.Is(err, data.ErrDuplicateRelationship):
			app.badRequestResponse(w, r, err)
		default:
			app.serverErrorResponse(w, r, err)
		}
		return
	}

	err = app.writeJSON(w, http.StatusCreated, envelope{"success": true}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	// SEND NOTIFICATION
	if conn, ok := app.notificationClients[int(input.FollowerID)]; ok {
		if err := conn.WriteMessage(websocket.TextMessage, []byte(data.NotificationTypeFriendRequest)); err != nil {
			app.logger.Error("error sending message to ", slog.Group("user", "id", input.FollowerID))
		}
	}
}

func (app *application) updateFollowingStatusHandler(w http.ResponseWriter, r *http.Request) {
	var input struct {
		FollowerID   int64  `json:"follower"`
		StatusAction string `json:"status"`
	}

	err := app.readJSON(w, r, &input)
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}

	status := strings.ToLower(strings.TrimSpace(input.StatusAction))
	if status != "accepted" && status != "rejected" {
		app.badRequestResponse(w, r, data.ErrInvalidFollowerStatus)
		return
	}

	user := app.contextGetUser(r)

	err = app.models.Followers.UpdateStatus(input.FollowerID, user.ID, status)
	if err != nil {
		switch {
		case errors.Is(err, data.ErrRecordNotFound):
			app.notFoundResponse(w, r)
		default:
			app.serverErrorResponse(w, r, err)
		}
		return
	}

	err = app.writeJSON(w, http.StatusCreated, envelope{"success": true}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

func (app *application) UnFollowHandler(w http.ResponseWriter, r *http.Request) {
	var input struct {
		FolloweeID int64 `json:"user"`
	}

	err := app.readJSON(w, r, &input)
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}

	user := app.contextGetUser(r)

	err = app.models.Followers.UnFollow(user.ID, input.FolloweeID)
	if err != nil {
		switch {
		case errors.Is(err, data.ErrRecordNotFound):
			app.notFoundResponse(w, r)
		default:
			app.serverErrorResponse(w, r, err)
		}
		return
	}

	err = app.writeJSON(w, http.StatusCreated, envelope{"success": true}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

func (app *application) ListFollowersHandler(w http.ResponseWriter, r *http.Request) {
	user := app.contextGetUser(r)

	followers, err := app.models.Followers.ListFollowers(user.ID)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	err = app.writeJSON(w, http.StatusOK, envelope{"followees": followers}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

func (app *application) ListFolloweesHandler(w http.ResponseWriter, r *http.Request) {
	user := app.contextGetUser(r)

	followees, err := app.models.Followers.ListFollowingUsers(user.ID)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	err = app.writeJSON(w, http.StatusOK, envelope{"followers": followees}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

func (app *application) getAllRequestFriendshipHandler(w http.ResponseWriter, r *http.Request) {
	user := app.contextGetUser(r)

	followees, err := app.models.Followers.GetPendingRequests(user.ID)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	err = app.writeJSON(w, http.StatusOK, envelope{"requests": followees}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}
