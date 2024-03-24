package main

import (
	"fmt"
	"net/http"
	"social-network/internal/data"
	"social-network/internal/validator"
	"strconv"
	"time"
)

func (app *application) CreateEventHandler(w http.ResponseWriter, r *http.Request) {
	v := validator.New()
	user := app.contextGetUser(r)
	group_id, err := strconv.Atoi(r.URL.Query().Get("group-id"))
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}
	//to check if a group with this ID exist
	group, err := app.models.Groups.GetGroupInfo(group_id)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	// to check if this user is a member of the group
	_, err = app.models.Groups.GetMember(group_id, int(user.ID))
	if err != nil {
		fmt.Println("---------erreur1--------------")
		app.serverErrorResponse(w, r, err)
		return
	}
	//event input
	var input struct {
		Name         string `json:"eventName"`
		Description  string `json:"eventDescription"`
		DateCreation string `json:"eventDate"`
		Going        string `json:"is_going"`
	}
	err = app.readJSON(w, r, &input)

	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}
	//to check event input
	v.Check(input.Name != "", "name", "must be provided")
	v.Check(input.Description != "", "description", "must be provided")
	v.Check((input.Going == "true" || input.Going == "false"), "is going", "must be true or false")
	format := "2006-01-02 15:04:05"
	date, err := time.Parse(format, input.DateCreation)
	v.Check(err == nil, "date format", "is not correct")
	v.Check(!date.Before(time.Now()), "date format", "must not be before now")
	if !v.Valid() {
		app.failedValidationResponse(w, r, v.Errors)
		return
	}

	event := &data.Event{
		Title:        input.Name,
		Description:  input.Description,
		AuthorID:     user.ID,
		AuthorName:   user.FirstName + user.LastName,
		AuthorAvatar: user.Avatar,
		GroupID:      group.ID,
	}
	err = app.models.Events.Insert(event)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	status := false
	if input.Going == "true" {
		status = true
	}
	err = app.models.Events.Participate(event.ID, user.ID, status)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	err = app.writeJSON(w, http.StatusCreated, envelope{"event": event}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

// Pour participer à un event
func (app *application) ParticipateEventHandler(w http.ResponseWriter, r *http.Request) {
	event_id, err := strconv.Atoi(r.URL.Query().Get("event-id"))
	if err != nil {
		app.badRequestResponse(w, r, err)
		fmt.Println("--------error1------------")
		return
	}
	status := r.URL.Query().Get("status")
	if status != "yes" && status != "no" {
		fmt.Println("---------erreur9--------------")
		app.badRequestResponse(w, r, err)
		return
	}

	going := false
	if status == "yes" {
		going = true
	}
	user := app.contextGetUser(r)
	//to check if a group with this ID exist
	event, err := app.models.Events.GetEventInfo(event_id)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		fmt.Println("--------error2------------")
		return
	}
	// to check if this user is a member of the group
	_, err = app.models.Groups.GetMember(int(event.GroupID), int(user.ID))
	if err != nil {
		fmt.Println("---------erreur1--------------")
		app.serverErrorResponse(w, r, err)
		return
	}
	err = app.models.Events.Participate(event.ID, user.ID, going)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		fmt.Println("--------error3------------")
		return
	}
	err = app.writeJSON(w, http.StatusCreated, envelope{"event": event}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		fmt.Println("--------error4------------")
	}
}

// pour recuper les infos d'un event et ses participant
func (app *application) ParticipantEventHandler(w http.ResponseWriter, r *http.Request) {
	user := app.contextGetUser(r)
	event_id, err := strconv.Atoi(r.URL.Query().Get("event-id"))
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}

	//check if event exist
	event, err := app.models.Events.GetEventInfo(event_id)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	// to check if this user is a member of the group
	_, err = app.models.Groups.GetMember(int(event.GroupID), int(user.ID))
	if err != nil {
		fmt.Println("---------erreur1--------------")
		app.serverErrorResponse(w, r, err)
		return
	}
	participant, err := app.models.Events.GetParticipantInfo(int(event.ID))
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
	err = app.writeJSON(w, http.StatusCreated, envelope{"event_infos": event,
		"participant": participant,
	}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}
