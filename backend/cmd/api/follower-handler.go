package main

import (
	"net/http"
	"social-network/internal/data"
)

func (app *application) requestFriendshipHandler(w http.ResponseWriter, r *http.Request) {
	var input struct {
		FollowerID int64 `json:"follower"`
	}

	err := app.readJSON(w, r, &input)
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}

	user := app.contextGetUser(r)

	follower, err := app.models.Users.GetUserByID(int(input.FollowerID))
	if err != nil {
		app.notFoundResponse(w, r)
		return
	}

	err = app.models.Followers.SendRequest(input.FollowerID, user.ID)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	if follower.ProfileStatus == "public" {

		err = app.models.Followers.UpdateStatus(input.FollowerID, user.ID, "accepted")
		if err != nil {
			app.serverErrorResponse(w, r, err)
			return
		}

	}
	err = app.writeJSON(w, http.StatusCreated, envelope{"success": true}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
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

	if input.StatusAction != "accepted" && input.StatusAction != "rejected" {
		app.badRequestResponse(w, r, data.ErrInvalidFollowerStatus)
		return
	}

	user := app.contextGetUser(r)

	follower, err := app.models.Users.GetUserByID(int(input.FollowerID))
	if err != nil {
		app.notFoundResponse(w, r)
		return
	}

	err = app.models.Followers.UpdateStatus(follower.ID, user.ID, input.StatusAction)
	if err != nil {
		app.serverErrorResponse(w, r, err)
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

	follower, err := app.models.Users.GetUserByID(int(input.FolloweeID))
	if err != nil {
		app.notFoundResponse(w, r)
		return
	}

	err = app.models.Followers.UnFollow(user.ID, follower.ID)
	if err != nil {
		app.serverErrorResponse(w, r, err)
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

	err = app.writeJSON(w, http.StatusOK, envelope{"followers": followers}, nil)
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

	err = app.writeJSON(w, http.StatusOK, envelope{"followees": followees}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}
