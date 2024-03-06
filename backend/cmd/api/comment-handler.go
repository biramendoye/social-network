package main

import (
	"html"
	"net/http"
	"social-network/internal/data"
	"social-network/internal/validator"
	"strconv"
	"strings"
)

func (app *application) addCommentHandler(w http.ResponseWriter, r *http.Request) {
	var input struct {
		Content  string `json:"content"`
		ImageURL string `json:"image"`
		IDPost   int    `json:"post-id"`
	}
	err := app.readJSON(w, r, &input)
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}
	user := app.contextGetUser(r)
	exist, err := app.models.Posts.Exist(input.IDPost)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	if !exist {
		app.notFoundResponse(w, r)
		return
	}
	comment := &data.Comment{
		Content:         strings.TrimSpace(html.EscapeString(input.Content)),
		ImageURL:        input.ImageURL,
		PostID:          int64(input.IDPost),
		AuthorID:        user.ID,
		AuthorFirstName: user.FirstName,
		AuthorLastName:  user.LastName,
		AuthorAvatar:    user.Avatar,
	}
	v := validator.New()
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
