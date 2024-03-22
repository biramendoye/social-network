package main

import (
	"fmt"
	"html"
	"net/http"
	"social-network/internal/data"
	"social-network/internal/validator"
	"strings"
)

func (app *application) createPostHandler(w http.ResponseWriter, r *http.Request) {
	v := validator.New()

	r.Body = http.MaxBytesReader(w, r.Body, app.config.maxFileSize)
	if err := r.ParseMultipartForm(app.config.maxFileSize); err != nil {
		switch {
		case err.Error() == "http: request body too large":
			v.AddError("image", "too big image : must be under 10MB")
			app.failedValidationResponse(w, r, v.Errors)
		default:
			app.badRequestResponse(w, r, err)
		}
		return
	}

	filename, err := app.handleFileUpload(r, "image")
	if err != nil {
		v.AddError("image", err.Error())
		app.failedValidationResponse(w, r, v.Errors)
		return
	}

	user := app.contextGetUser(r)

	post := &data.Post{
		Status:     strings.ToLower(strings.TrimSpace(r.PostFormValue("status"))),
		Content:    strings.TrimSpace(html.EscapeString(r.PostFormValue("content"))),
		AuthorID:   user.ID,
		AuthorName: user.FirstName + user.LastName,
	}

	if post.Content == "null" {
		post.Content = ""
	}
	fmt.Println("STATUS", post.Status)

	if filename != "" {
		post.ImageURL = fmt.Sprintf("http://%s:%v/static/%s", app.config.hostname, app.config.port, filename)
	}

	if data.ValidatePost(v, post); !v.Valid() {
		app.failedValidationResponse(w, r, v.Errors)
		return
	}

	if post.Status == "followers" {
		followerIDs, err := app.cleanIDs(strings.TrimSpace(r.PostFormValue("followers")))
		if err != nil {
			v.AddError("specific user IDs", err.Error())
			app.failedValidationResponse(w, r, v.Errors)
			return
		}

		err = app.models.Posts.InsertPostWithSpecificUsers(post, followerIDs)
		if err != nil {
			app.serverErrorResponse(w, r, err)
			return
		}
	} else {
		err = app.models.Posts.Insert(post)
		if err != nil {
			app.serverErrorResponse(w, r, err)
			return
		}
	}

	err = app.writeJSON(w, http.StatusCreated, envelope{"post": post}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

func (app *application) listPostsHandler(w http.ResponseWriter, r *http.Request) {
	user := app.contextGetUser(r)

	posts, err := app.models.Posts.GetFeedPosts(user.ID)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	err = app.writeJSON(w, http.StatusOK, envelope{"posts": posts, "user": user}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

func (app *application) getUserPostsHandler(w http.ResponseWriter, r *http.Request) {
	user := app.contextGetUser(r)

	posts, err := app.models.Posts.GetUserPosts(user.ID)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	err = app.writeJSON(w, http.StatusOK, envelope{"posts": posts, "user": user}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}
