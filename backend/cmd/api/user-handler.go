package main

import (
	"errors"
	"fmt"
	"html"
	"net/http"
	"social-network/internal/data"
	"social-network/internal/validator"
	"strconv"
	"strings"
	"time"
)

func (app *application) userRegisterHandler(w http.ResponseWriter, r *http.Request) {
	v := validator.New()

	r.Body = http.MaxBytesReader(w, r.Body, app.config.maxFileSize)
	if err := r.ParseMultipartForm(app.config.maxFileSize); err != nil {
		switch {
		case err.Error() == "http: request body too large":
			v.AddError("avatar", "too big image : must be under 10MB")
			app.failedValidationResponse(w, r, v.Errors)
		default:
			app.badRequestResponse(w, r, err)
		}
		return
	}

	filename, err := app.handleFileUpload(r, "avatar")
	if err != nil {
		v.AddError("avatar", err.Error())
		app.failedValidationResponse(w, r, v.Errors)
		return
	}

	user := &data.User{
		Email:     strings.TrimSpace(html.EscapeString(r.PostFormValue("email"))),
		Password:  r.PostFormValue("password"),
		FirstName: strings.TrimSpace(html.EscapeString(r.PostFormValue("firstname"))),
		LastName:  strings.TrimSpace(html.EscapeString(r.PostFormValue("lastname"))),
		Nickname:  strings.TrimSpace(html.EscapeString(r.PostFormValue("nickname"))),
		Bio:       strings.TrimSpace(html.EscapeString(r.PostFormValue("bio"))),
	}
	user.DateOfBirth, _ = time.Parse("2006-01-02", r.PostFormValue("dob"))
	if filename != "" {
		user.Avatar = fmt.Sprintf("http://%s:%v/static/%s", app.config.hostname, app.config.port, filename)
	} else {
		user.Avatar = fmt.Sprintf("http://%s:%v/static/default.png", app.config.hostname, app.config.port)
	}

	if data.ValidateUser(v, user); !v.Valid() {
		app.failedValidationResponse(w, r, v.Errors)
		return
	}

	err = app.models.Users.Insert(user)
	if err != nil {
		switch {
		case errors.Is(err, data.ErrDuplicateEmail):
			v.AddError("email", "a user with this email already exists")
			app.failedValidationResponse(w, r, v.Errors)
		case errors.Is(err, data.ErrDuplicateUsername):
			v.AddError("nickname", "a user with the same nickname already exists")
			app.failedValidationResponse(w, r, v.Errors)
		default:
			app.serverErrorResponse(w, r, err)
		}
		return
	}

	err = app.writeJSON(w, http.StatusCreated, envelope{"user": user}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

func (app *application) createAuthTokenHandler(w http.ResponseWriter, r *http.Request) {
	var input struct {
		Email    string `json:"email"`
		Password string `json:"password"`
	}
	err := app.readJSON(w, r, &input)

	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}

	v := validator.New()

	v.Check(input.Email != "", "email", "must be provided")
	v.Check(validator.Matches(input.Email, validator.EmailRX), "email", "must be a valid email address")

	if input.Password != "" {
		v.Check(input.Password != "", "password", "must be provided")
		v.Check(len(input.Password) >= 8, "password", "must be at least 8 bytes long")
		v.Check(len(input.Password) <= 72, "password", "must not be more than 72 bytes long")
	}

	if !v.Valid() {
		app.failedValidationResponse(w, r, v.Errors)
		return
	}

	user, err := app.models.Users.GetUserByEmail(input.Email)
	if err != nil {
		switch {
		case errors.Is(err, data.ErrRecordNotFound):
			app.invalidCredentialsResponse(w, r)
		default:
			app.serverErrorResponse(w, r, err)
		}
		return
	}

	match, err := data.CheckPasswordHash(input.Password, user.Password)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	if !match {
		app.invalidCredentialsResponse(w, r)
		return
	}

	err = app.models.Tokens.DeleteAllForUser(user.ID)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	token, err := app.models.Tokens.New(user.ID, 24*time.Hour)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	err = app.writeJSON(w, http.StatusCreated, envelope{"authentication_token": token, "user": user}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

func (app *application) listUsersHandlers(w http.ResponseWriter, r *http.Request) {
	user := app.contextGetUser(r)

	users, err := app.models.Users.ListUsers(user.ID)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	err = app.writeJSON(w, http.StatusOK, envelope{"users": users}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

func (app *application) updateUserProfileHandler(w http.ResponseWriter, r *http.Request) {
	var input struct {
		ProfileStatus string `json:"profile_status"`
	}

	err := app.readJSON(w, r, &input)
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}

	v := validator.New()
	v.Check(validator.In(strings.TrimSpace(input.ProfileStatus), "public", "private"), "profile", "must be public or private")
	if !v.Valid() {
		app.failedValidationResponse(w, r, v.Errors)
		return
	}

	user := app.contextGetUser(r)
	user.ProfileStatus = input.ProfileStatus

	err = app.models.Users.UpdateProfile(user)
	if err != nil {
		switch {
		case errors.Is(err, data.ErrRecordNotFound):
			app.notFoundResponse(w, r)
		default:
			app.serverErrorResponse(w, r, err)
		}
		return
	}

	app.contextSetUser(r, user)
}

func (app *application) getUserProfileHandler(w http.ResponseWriter, r *http.Request) {
	userID, err := strconv.Atoi(r.URL.Path[len("/users/profile/"):])
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}

	user := app.contextGetUser(r)

	userProfile, err := app.models.Users.GetUserByID(userID)
	if err != nil {
		switch {
		case errors.Is(err, data.ErrRecordNotFound):
			app.notFoundResponse(w, r)
		default:
			app.serverErrorResponse(w, r, err)
		}
		return
	}

	posts, err := app.models.Posts.GetUserPosts(userProfile.ID)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	followees, err := app.models.Followers.ListFollowers(userProfile.ID)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	followers, err := app.models.Followers.ListFollowingUsers(userProfile.ID)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	exists, err := app.models.Followers.IsFollower(user.ID, userProfile.ID)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	if userProfile.ProfileStatus == "private" && !exists {
		err = app.writeJSON(w, http.StatusUnauthorized, envelope{"message": "this is an private account, you have to follow first!"}, nil)
		if err != nil {
			app.serverErrorResponse(w, r, err)
		}
		return
	}

	err = app.writeJSON(w, http.StatusCreated, envelope{
		"user":      userProfile,
		"posts":     posts,
		"followees": followees,
		"followers": followers,
	}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}
