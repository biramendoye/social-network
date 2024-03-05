package main

import (
	"errors"
	"fmt"
	"net/http"
	"social-network/internal/data"
	"social-network/internal/image"
	"social-network/internal/validator"
)

func (app *application) createPostHandler(w http.ResponseWriter, r *http.Request) {
	v := validator.New()

	err := r.ParseMultipartForm(10 << 20)
	if err != nil {
		v.AddError("image", "too big image :  must be under 10MB")
		app.failedValidationResponse(w, r, v.Errors)
		return
	}

	file, header, err := r.FormFile("image")
	if err != nil {
		switch {
		case errors.Is(err, http.ErrMissingFile):
			v.AddError("image", err.Error())
			app.failedValidationResponse(w, r, v.Errors)
		default:
			app.serverErrorResponse(w, r, err)
		}
		return
	}

	err = image.ProcessImage(file)
	if err != nil {
		v.AddError("image", err.Error())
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

	user := app.contextGetUser(r)

	post := &data.Post{
		Content:    r.PostFormValue("content"),
		ImageURL:   fmt.Sprintf("%s:%v/static/%s", app.config.hostname, app.config.port, filename),
		Status:     r.PostFormValue("status"),
		AuthorID:   user.ID,
		AuthorName: user.FirstName + user.LastName,
	}

	if data.ValidatePost(v, post); !v.Valid() {
		app.failedValidationResponse(w, r, v.Errors)
		return
	}

	err = app.models.Posts.Insert(post)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	err = app.writeJSON(w, http.StatusCreated, envelope{"post": post}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}

	file.Close()
}

func (app *application) listPostsHandler(w http.ResponseWriter, r *http.Request) {
	inputFilters := data.Filters{}

	v := validator.New()

	qs := r.URL.Query()

	inputFilters.Page = app.readInt(qs, "page", 1, v)
	inputFilters.PageSize = app.readInt(qs, "page_size", 10, v)

	if data.ValidateFilters(v, inputFilters); !v.Valid() {
		app.failedValidationResponse(w, r, v.Errors)
		return
	}

	posts, metadata, err := app.models.Posts.GetAll(inputFilters)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	err = app.writeJSON(w, http.StatusOK, envelope{"posts": posts, "metadata": metadata}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

func (app *application) getUserPostsHandler(w http.ResponseWriter, r *http.Request) {
	inputFilters := data.Filters{}

	v := validator.New()

	qs := r.URL.Query()

	inputFilters.Page = app.readInt(qs, "page", 1, v)
	inputFilters.PageSize = app.readInt(qs, "page_size", 10, v)

	if data.ValidateFilters(v, inputFilters); !v.Valid() {
		app.failedValidationResponse(w, r, v.Errors)
		return
	}

	user := app.contextGetUser(r)

	posts, metadata, err := app.models.Posts.GetUserPosts(int(user.ID), inputFilters)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	err = app.writeJSON(w, http.StatusOK, envelope{"posts": posts, "metadata": metadata}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}
