package main

import (
	"net/http"
	"social-network/internal/data"
	"social-network/internal/validator"
	"strconv"
)

func (app *application) CreateGroupHandler(w http.ResponseWriter, r *http.Request) {
	v := validator.New()
	user := app.contextGetUser(r)

	group := &data.Group{
		Title:       r.PostFormValue("title"),
		Description: r.PostFormValue("description"),
		AdminID:     user.ID,
		AdminName:   user.FirstName + user.LastName,
		AdminAvatar: user.Avatar,
	}

	if data.ValidateGroup(v, group); !v.Valid() {
		app.failedValidationResponse(w, r, v.Errors)
		return
	}

	err := app.models.Groups.Insert(group)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	err = app.models.Groups.SendRequest(group.ID, user.ID, "accepted")
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	err = app.writeJSON(w, http.StatusCreated, envelope{"group": group}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

func (app *application) DemandJoinGroupHandler(w http.ResponseWriter, r *http.Request) {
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
	user := app.contextGetUser(r)
	// to check if this user is a member of the group
	//notice that the admin is also a member with accepted status
	member, err := app.models.Groups.GetMember(group_id, int(user.ID))
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	// to check if the member is accepted
	if member.Status != "accepted" {
		app.notAutorizedAction(w, r)
	}
	err = app.models.Groups.SendRequest(group.ID, user.ID, "join")
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	err = app.writeJSON(w, http.StatusCreated, envelope{"group": group}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

func (app *application) AcceptDemandHandler(w http.ResponseWriter, r *http.Request) {
	group_id, err := strconv.Atoi(r.URL.Query().Get("group-id"))
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}
	group, err := app.models.Groups.GetGroupInfo(group_id)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	user := app.contextGetUser(r)
	// to check if this user is a member of the group
	member, err := app.models.Groups.GetMember(group_id, int(user.ID))
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	// to check if the member is accepted
	if member.Status == "accepted" {
		app.notAutorizedAction(w, r)

	}
	err = app.models.Groups.UpdateStatus(group.ID, user.ID, "accepted")
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	err = app.writeJSON(w, http.StatusCreated, envelope{"group": group}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}
