package main

import (
	"errors"
	"fmt"
	"net/http"
	"social-network/internal/data"
	"social-network/internal/image"
	"social-network/internal/validator"
	"time"
)

func (app *application) userRegisterHandler(w http.ResponseWriter, r *http.Request) {
	v := validator.New()

	err := r.ParseMultipartForm(10 << 20)
	if err != nil {
		v.AddError("avatar", "too big image :  must be under 10MB")
		app.failedValidationResponse(w, r, v.Errors)
		return
	}

	file, header, err := r.FormFile("avatar")
	if err != nil && !errors.Is(err, http.ErrMissingFile) {
		app.serverErrorResponse(w, r, err)
		return
	}
	withImage := errors.Is(err, http.ErrMissingFile)
	filename := "" 

	if !withImage {
		err = image.ProcessImage(file)
		if err != nil {
			v.AddError("avatar", err.Error())
			app.failedValidationResponse(w, r, v.Errors)
			return
		}
		filename, err := image.RenameImage(header)
		if err != nil {
			app.serverErrorResponse(w, r, err)
			return
		}
		err = image.SaveImage(filename, app.config.imagesFolder, file)
		if err != nil {
			app.serverErrorResponse(w, r, err)
			return
		}
	}

	dob, err := time.Parse("2006-01-02", r.PostFormValue("dob"))
	if err != nil {
		v.AddError("date of birth", err.Error())
		app.failedValidationResponse(w, r, v.Errors)
		return
	}

	user := &data.User{
		Email:       r.PostFormValue("email"),
		Password:    r.PostFormValue("password"),
		FirstName:   r.PostFormValue("firstname"),
		LastName:    r.PostFormValue("lastname"),
		DateOfBirth: dob,
		// Avatar:      fmt.Sprintf("%s:%v/static/%s", app.config.hostname, app.config.port, filename),
		Nickname: r.PostFormValue("nickname"),
		Bio:      r.PostFormValue("bio"),
	}
	if !withImage {
		user.Avatar = fmt.Sprintf("%s:%v/static/%s", app.config.hostname, app.config.port, filename)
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

	file.Close()
}

func (app *application) createAuthTokenHandler(w http.ResponseWriter, r *http.Request) {
	var input struct {
		Email    string `json:"email"`
		Password string `json:"password"`
	}
	err := app.readJSON(w, r, &input)
	fmt.Println("input:", input)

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

	err = app.writeJSON(w, http.StatusCreated, envelope{"authentication_token": token}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

func (app *application) listUsersHandlers(w http.ResponseWriter, r *http.Request) {
	users, err := app.models.Users.ListUsers()
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	err = app.writeJSON(w, http.StatusOK, envelope{"users": users}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}
