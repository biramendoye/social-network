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

func (app *application) CreateGroupHandler(w http.ResponseWriter, r *http.Request) {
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

	group := &data.Group{
		Title:       strings.TrimSpace(html.EscapeString(r.PostFormValue("title"))),
		Description: strings.TrimSpace(html.EscapeString(r.PostFormValue("description"))),
		AdminID:     user.ID,
		AdminName:   user.FirstName + user.LastName,
		AdminAvatar: user.Avatar,
	}

	if filename != "" {
		group.ImageCouverture = fmt.Sprintf("http://%s:%v/static/%s", app.config.hostname, app.config.port, filename)
	}

	if data.ValidateGroup(v, group); !v.Valid() {
		app.failedValidationResponse(w, r, v.Errors)
		return
	}

	err = app.models.Groups.Insert(group)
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

// Pour rejoindre un group
func (app *application) DemandJoinGroupHandler(w http.ResponseWriter, r *http.Request) {
	group_id, err := strconv.Atoi(r.URL.Query().Get("group-id"))
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}
	user := app.contextGetUser(r)
	//to check if a group with this ID exist
	group, err := app.models.Groups.GetGroupInfo(group_id)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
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

// Pour inviter un utilisateur à joindre le groupe
func (app *application) InviteJoinGroupHandler(w http.ResponseWriter, r *http.Request) {
	group_id, err := strconv.Atoi(r.URL.Query().Get("group-id"))
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}
	guess_id, err := strconv.Atoi(r.URL.Query().Get("guess-id"))
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}
	user := app.contextGetUser(r)
	//check if guess is a user
	guess, err := app.models.Users.GetUserByID(guess_id)
	if err != nil {
		app.notFoundResponse(w, r)
		return
	}
	//to check if a group with this ID exist
	group, err := app.models.Groups.GetGroupInfo(group_id)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	// to check if this user is a member of the group
	//notice that the admin is also a member with accepted status
	member, err := app.models.Groups.GetMember(group_id, int(user.ID))
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	// to check if the member is accepted
	if member.Status != "accepted" {
		app.serverErrorResponse(w, r, err)
	}
	err = app.models.Groups.SendRequest(group.ID, guess.ID, "invitation")
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	err = app.writeJSON(w, http.StatusCreated, envelope{"group": group}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

// Pour accepter la demande d'un utilisateur par un admin du groupe.
func (app *application) ResponseJoinByAdminHandler(w http.ResponseWriter, r *http.Request) {
	user := app.contextGetUser(r)
	guess_id, err := strconv.Atoi(r.URL.Query().Get("guess-id"))
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}
	status := r.URL.Query().Get("status")
	if status != "accepted" && status != "rejected" {
		app.badRequestResponse(w, r, err)
		return
	}
	//check if guess is a user
	guess, err := app.models.Users.GetUserByID(guess_id)
	if err != nil {
		app.notFoundResponse(w, r)
		return
	}
	group_id, err := strconv.Atoi(r.URL.Query().Get("group-id"))
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}
	//check if group exist
	group, err := app.models.Groups.GetGroupInfo(group_id)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	//check if user is a the admin of the group
	if group.AdminID != user.ID {
		app.notAutorizedAction(w, r)
		return
	}
	// to check if this user is a member of the group
	member, err := app.models.Groups.GetMember(group_id, int(guess.ID))
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	// to check if the member is accepted
	if member.Status == "accepted" {
		app.notAutorizedAction(w, r)

	}
	err = app.models.Groups.UpdateStatus(group.ID, guess.ID, status)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	err = app.writeJSON(w, http.StatusCreated, envelope{"group": group}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

// Pour accepter la demande par un utilisateur.
func (app *application) ResponseJoinByUserHandler(w http.ResponseWriter, r *http.Request) {
	user := app.contextGetUser(r)
	group_id, err := strconv.Atoi(r.URL.Query().Get("group-id"))
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}
	status := r.URL.Query().Get("status")
	if status != "accepted" && status != "rejected" {
		app.badRequestResponse(w, r, err)
		return
	}
	//check if group exist
	group, err := app.models.Groups.GetGroupInfo(group_id)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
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
	err = app.models.Groups.UpdateStatus(group.ID, user.ID, status)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	err = app.writeJSON(w, http.StatusCreated, envelope{"group": group}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

// Pour lister les groupes pour lesquelles un utilisateur est membre.
func (app *application) ListAcceptedGroupHandler(w http.ResponseWriter, r *http.Request) {
	user := app.contextGetUser(r)

	listGroup, err := app.models.Groups.GetGroups(int(user.ID))
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	var acceptedGroups []data.Group
	for _, group := range listGroup {
		if group.Status == "accepted" {
			acceptedGroups = append(acceptedGroups, group)
		}
	}
	err = app.writeJSON(w, http.StatusCreated, envelope{"accepted_groups": acceptedGroups}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

// Pour lister les groupes pour lesquelles un utilisateur a des demandes d'invitation.
func (app *application) ListDemandGroupHandler(w http.ResponseWriter, r *http.Request) {
	user := app.contextGetUser(r)

	listGroup, err := app.models.Groups.GetGroups(int(user.ID))
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	var demandGroups []data.Group
	for _, group := range listGroup {
		if group.Status == "invitation" {
			demandGroups = append(demandGroups, group)
		}
	}
	err = app.writeJSON(w, http.StatusCreated, envelope{"demand_groups": demandGroups}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

// Pour lister les groupes pour lesquelles un utilisateur peut faire une demande.
func (app *application) ListSuggestedGroupHandler(w http.ResponseWriter, r *http.Request) {
	user := app.contextGetUser(r)
	allGroup, err := app.models.Groups.GetAllGroups()
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	listGroup, err := app.models.Groups.GetGroups(int(user.ID))
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	if len(listGroup) == 0 {
		err = app.writeJSON(w, http.StatusCreated, envelope{"suggested_groups": allGroup}, nil)
		if err != nil {
			app.serverErrorResponse(w, r, err)
		}
		return
	}
	var suggestedGroups []data.Group
	for _, groupe := range allGroup {
		count := 0
		for _, groupe1 := range listGroup {
			if groupe.ID == groupe1.ID {
				count++
			}
		}
		if count == 0 {
			suggestedGroups = append(suggestedGroups, groupe)
		}
	}
	fmt.Println("all", allGroup)
	fmt.Println("group member:", listGroup)
	fmt.Println("suggested group:", suggestedGroups)
	err = app.writeJSON(w, http.StatusCreated, envelope{"suggested_groups": suggestedGroups}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

// pour recuper les infos d'un group et ses membres
func (app *application) ListMemberGroupHandler(w http.ResponseWriter, r *http.Request) {
	user := app.contextGetUser(r)
	group_id, err := strconv.Atoi(r.URL.Query().Get("group-id"))
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}

	status := r.URL.Query().Get("status")
	if status != "accepted" && status != "rejected" && status != "invitation" && status != "join" {
		app.badRequestResponse(w, r, fmt.Errorf("status %v not accepted", status))
		return
	}

	//check if group exist
	group, err := app.models.Groups.GetGroupInfo(group_id)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	members, err := app.models.Groups.GetMembersInfo(int(group.ID), status)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}

	status = "join"
	if user.ID == group.AdminID {
		status = "admin"
	} else {
		for _, userM := range members {
			if userM.ID == user.ID {
				member, err := app.models.Groups.GetMember(group_id, int(user.ID))
				if err != nil {
					app.serverErrorResponse(w, r, err)
					return
				}
				status = member.Status
			}
		}
	}
	err = app.writeJSON(w, http.StatusCreated, envelope{"group_infos": group, "status": status, "group_member": members}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}
