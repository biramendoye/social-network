package main

import (
	"net/http"
	"social-network/internal/data"
)

func (app *application) createEventHandler(w http.ResponseWriter, r *http.Request) {
	var input struct {
		Title       string `json:"title"`
		Description string `json:"description"`
		ImageURL    string `json:"image"`
		GroupID     int    `json:"group-id"`
	}
	err := app.readJSON(w, r, &input)
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}

	user := app.contextGetUser(r)

	event := &data.Event{
		Title:        input.Title,
		Description:  input.Description,
		ImageURL:     input.ImageURL,
		AuthorID:     user.ID,
		AuthorName:   user.FirstName + " " + user.LastName,
		AuthorAvatar: user.Avatar,
	}

	err = app.models.Events.Insert(event)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	err = app.writeJSON(w, http.StatusCreated, envelope{"event": event}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}
func (app *application) listEventsHandler(w http.ResponseWriter, r *http.Request) {
	events, err := app.models.Events.ListEvent()
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	err = app.writeJSON(w, http.StatusOK, envelope{"events": events}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}
