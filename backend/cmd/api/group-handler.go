package main

import (
	"net/http"
	"social-network/internal/data"
)

func (app *application) createGroupHandler(w http.ResponseWriter, r *http.Request) {
	var input struct {
		Name        string `json:"name"`
		Description string `json:"description"`
	}

	err := app.readJSON(w, r, &input)
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}
	user := app.contextGetUser(r)

	group := &data.Group{
		Name:        input.Name,
		Description: input.Description,
		Admin:       user.ID,
	}

	err = app.models.Groups.Insert(group)

	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	err = app.writeJSON(w, http.StatusCreated, envelope{"group": group}, nil)
	if err!= nil {
        app.serverErrorResponse(w, r, err)
    }
}
