package main

import (
	"net/http"
	"social-network/internal/data"
	"social-network/internal/validator"
)

func (app *application) createPostHandler(w http.ResponseWriter, r *http.Request) {
	var input struct {
		Content  string `json:"content"`
		ImageURL string `json:"image"`
		Status   string `json:"status"`
	}

	err := app.readJSON(w, r, &input)
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}

	user := app.contextGetUser(r)

	post := &data.Post{
		Content:    input.Content,
		ImageURL:   input.ImageURL,
		Status:     input.Status,
		AuthorID:   user.ID,
		AuthorName: user.FirstName + user.LastName,
	}

	v := validator.New()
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
