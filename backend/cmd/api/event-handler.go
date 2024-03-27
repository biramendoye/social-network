package main

import (
	"fmt"
	"log/slog"
	"net/http"
	"social-network/internal/data"
	"social-network/internal/validator"
	"strconv"
	"time"

	"github.com/gorilla/websocket"
)

func (app *application) CreateEventHandler(w http.ResponseWriter, r *http.Request) {
	v := validator.New()
	user := app.contextGetUser(r)

	//event input
	var input struct {
		Name         string `json:"eventName"`
		Description  string `json:"eventDescription"`
		DateCreation string `json:"eventDate"`
		Going        string `json:"attendance"`
		GroupID      string `json:"groupId"`
	}
	err := app.readJSON(w, r, &input)
	fmt.Println("-----event--------: ", input)
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}
	//to check event input
	v.Check(input.Name != "", "name", "must be provided")
	v.Check(input.Description != "", "description", "must be provided")
	v.Check((input.Going == "going" || input.Going == "not_going"), "is going", "must be true or false")
	format := "2006-01-02T15:04"
	date_creation, err := time.Parse(format, input.DateCreation)
	v.Check(err == nil, "date format", "is not correct")
	//v.Check(!date.Before(time.Now()), "date format", "must not be before now")
	if !v.Valid() {
		fmt.Println("------errreur1-----------:", v.Errors)
		app.failedValidationResponse(w, r, v.Errors)
		return
	}
	// to check if a group with this ID exist
	groupID, err := strconv.Atoi(input.GroupID)
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}
	group, err := app.models.Groups.GetGroupInfo(groupID)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	fmt.Println("groupppppppp", group)
	event := &data.Event{
		Title:        input.Name,
		Description:  input.Description,
		AuthorID:     user.ID,
		AuthorName:   user.FirstName + user.LastName,
		AuthorAvatar: user.Avatar,
		GroupID:      group.ID,
		CreatedAt:    date_creation,
	}
	fmt.Println("event--------------:", group)
	err = app.models.Events.Insert(event)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	status := false
	if input.Going == "going" {
		status = true
	}
	err = app.models.Events.Participate(event.ID, user.ID, status)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	fmt.Println("event:", event)
	err = app.writeJSON(w, http.StatusCreated, envelope{"event": event}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	// SEND NOTIFICATION
	members, err := app.models.Groups.GetMembersInfo(int(event.GroupID))
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	for _, member := range members {
		if conn, ok := app.notificationClients[int(member.ID)]; ok {
			if err := conn.WriteMessage(websocket.TextMessage, []byte(data.NotificationTypeGroupEvent+group.Title)); err != nil {
				app.logger.Error("error sending message to ", slog.Group("user", "id", member.ID))
			}
		}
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
	if status != "accepted" && status != "rejected" {
		fmt.Println("---------erreur9--------------")
		app.badRequestResponse(w, r, err)
		return
	}

	going := false
	if status == "accepted" {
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
		fmt.Println("error part5")

		return
	}

	//check if event exist
	event, err := app.models.Events.GetEventInfo(event_id)
	if err != nil {
		fmt.Println("error part1")
		app.serverErrorResponse(w, r, err)
		return
	}
	users, err := app.models.Events.GetParticipantInfo(int(event.ID))
	if err != nil {
		fmt.Println("error part2")

		app.serverErrorResponse(w, r, err)
		return
	}
	var participant []data.User
	var notParticipant []data.User
	status := "invite"
	for _, userE := range users {
		if userE.StatusEvent == "going" {
			participant = append(participant, userE)
		} else {
			notParticipant = append(notParticipant, userE)
		}
		if user.ID == userE.ID {
			if userE.StatusEvent == "going" {
				status = "accepted"
			} else {
				status = "rejected"
			}
		}
	}
	fmt.Println("error part2")

	err = app.writeJSON(w, http.StatusCreated, envelope{"event_infos": event,
		"participant":     participant,
		"not_participant": notParticipant,
		"status":          status,
	}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		fmt.Println("error part3")

	}
}
