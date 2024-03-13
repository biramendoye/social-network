package main

import (
	"fmt"
	"html"
	"net/http"
	"social-network/internal/data"
	"social-network/internal/validator"
	"strconv"
	"strings"
)

func (app *application) addCommentHandler(w http.ResponseWriter, r *http.Request) {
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

	comment := &data.Comment{
		Content:         strings.TrimSpace(html.EscapeString(r.PostFormValue("content"))),
		AuthorID:        user.ID,
		AuthorFirstName: user.FirstName,
		AuthorLastName:  user.LastName,
		AuthorAvatar:    user.Avatar,
	}

	if filename != "" {
		comment.ImageURL = fmt.Sprintf("http://%s:%v/static/%s", app.config.hostname, app.config.port, filename)
	}

	postID, err := strconv.Atoi(r.PostFormValue("post-id"))
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}

	comment.PostID = int64(postID)

	if data.ValidateComment(v, comment); !v.Valid() {
		app.failedValidationResponse(w, r, v.Errors)
		return
	}

	err = app.models.Comments.Insert(comment)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	err = app.writeJSON(w, http.StatusCreated, envelope{"comment": comment}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}
func (app *application) listCommentHandler(w http.ResponseWriter, r *http.Request) {
	idPost, err := strconv.Atoi(r.URL.Query().Get("id-post"))
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}
	exist, err := app.models.Posts.Exist(idPost)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	if !exist {
		app.notFoundResponse(w, r)
	}
	comments, err := app.models.Comments.GetPostComments(idPost)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	err = app.writeJSON(w, http.StatusOK, envelope{"comments": comments}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}
