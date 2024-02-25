package main

import (
	"net/http"
	"social-network/internal/data"
	"social-network/internal/validator"
)

func (app *application) createCommentHandler(w http.ResponseWriter, r *http.Request) {
	var input struct {
		Content  string `json:"content"`
		ImageURL string `json:"image"`
		PostID int64 `json:"post-id"`
	}

	err := app.readJSON(w, r, &input)
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}

	user := app.contextGetUser(r)

	comment := &data.Comment{
		Content:    input.Content,
		ImageURL:   input.ImageURL,
		PostID:   input.PostID,
		AuthorFirstName: user.FirstName,
		AuthorLastName: user.LastName,
		AuthorID: user.ID,
		AuthorAvatar: user.Avatar,
	}

	v := validator.New()
	if data.ValidateComment(v, comment); !v.Valid() {
		app.failedValidationResponse(w, r, v.Errors)
		return
	}

	err = app.models.Comment.Insert(comment)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	err = app.writeJSON(w, http.StatusCreated, envelope{"comment": comment}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}
