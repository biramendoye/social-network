package main

import (
	"fmt"
	"log/slog"
	"net/http"
	"social-network/internal/data"
	"social-network/internal/validator"
	"strconv"

	"github.com/gorilla/websocket"
)

func (app *application) CreateGroupHandler(w http.ResponseWriter, r *http.Request) {
	v := validator.New()
	user := app.contextGetUser(r)
	var input struct {
		Name        string `json:"groupName"`
		Description string `json:"groupDescription"`
	}
	err := app.readJSON(w, r, &input)

	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}

	v.Check(input.Name != "", "name", "must be provided")
	v.Check(input.Description != "", "description", "must be provided")

	if !v.Valid() {
		app.failedValidationResponse(w, r, v.Errors)
		return
	}

	group := &data.Group{
		Title:       input.Name,
		Description: input.Description,
		AdminID:     user.ID,
		AdminName:   user.FirstName + user.LastName,
		AdminAvatar: user.Avatar,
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
		fmt.Println("--------error1------------")
		return
	}
	user := app.contextGetUser(r)
	//to check if a group with this ID exist
	group, err := app.models.Groups.GetGroupInfo(group_id)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		fmt.Println("--------error2------------")
		return
	}
	err = app.models.Groups.SendRequest(group.ID, user.ID, "join")
	if err != nil {
		app.serverErrorResponse(w, r, err)
		fmt.Println("--------error3------------")
		return
	}
	err = app.writeJSON(w, http.StatusCreated, envelope{"group": group}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	// SEND NOTIFICATION
	if conn, ok := app.notificationClients[int(group.AdminID)]; ok {
		if err := conn.WriteMessage(websocket.TextMessage, []byte(data.NotificationTypeGroupJoin+" "+group.Title)); err != nil {
			app.logger.Error("error sending message to ", slog.Group("user", "id", group.AdminID))
		}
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
		return
	}
	err = app.models.Groups.SendRequest(group.ID, guess.ID, "invitation")
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	err = app.writeJSON(w, http.StatusCreated, envelope{"group": group, "user": guess}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	if conn, ok := app.notificationClients[int(guess.ID)]; ok {
		if err := conn.WriteMessage(websocket.TextMessage, []byte(data.NotificationTypeGroupInvite)); err != nil {
			app.logger.Error("error sending message to ", slog.Group("user", "id", guess_id))
		}
	}
}

// Pour accepter la demande d'un utilisateur par un admin du groupe.
func (app *application) ResponseJoinByAdminHandler(w http.ResponseWriter, r *http.Request) {
	user := app.contextGetUser(r)
	guess_id, err := strconv.Atoi(r.URL.Query().Get("guess-id"))
	if err != nil {
		fmt.Println("---------erreur8--------------")
		app.badRequestResponse(w, r, err)
		return
	}
	status := r.URL.Query().Get("status")
	if status != "accepted" && status != "rejected" {
		fmt.Println("---------erreur9--------------")
		app.badRequestResponse(w, r, err)
		return
	}
	//check if guess is a user
	guess, err := app.models.Users.GetUserByID(guess_id)
	if err != nil {
		fmt.Println("---------erreur10--------------")
		app.notFoundResponse(w, r)
		return
	}
	group_id, err := strconv.Atoi(r.URL.Query().Get("group-id"))
	if err != nil {
		fmt.Println("---------erreur11--------------")
		app.badRequestResponse(w, r, err)
		return
	}
	//check if group exist
	group, err := app.models.Groups.GetGroupInfo(group_id)
	if err != nil {
		fmt.Println("---------erreur3--------------")
		app.serverErrorResponse(w, r, err)
		return
	}
	//check if user is a the admin of the group
	if group.AdminID != user.ID {
		fmt.Println("---------erreur7--------------")
		fmt.Println("id user:", user.ID)
		fmt.Println("id admin:", group.AdminID)
		app.notAutorizedAction(w, r)
		return
	}
	// to check if this user is a member of the group
	member, err := app.models.Groups.GetMember(group_id, int(guess.ID))
	if err != nil {
		fmt.Println("---------erreur1--------------")
		app.serverErrorResponse(w, r, err)
		return
	}
	// to check if the member is accepted
	if member.Status == "accepted" {
		fmt.Println("---------erreur6--------------")

		app.notAutorizedAction(w, r)
		return

	}
	err = app.models.Groups.UpdateStatus(group.ID, guess.ID, status)
	if err != nil {
		fmt.Println("---------erreur2--------------", err)
		app.serverErrorResponse(w, r, err)
		return
	}
	member.Status = status
	err = app.writeJSON(w, http.StatusCreated, envelope{"group": group, "member": member}, nil)
	if err != nil {
		fmt.Println("---------erreur4--------------")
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
		return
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
	// fmt.Println("all", allGroup)
	// fmt.Println("group member:", listGroup)
	// fmt.Println("suggested group:", suggestedGroups)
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

	//check if group exist
	group, err := app.models.Groups.GetGroupInfo(group_id)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	members, err := app.models.Groups.GetMembersInfo(int(group.ID))
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	var privacy bool

	status := "new"
	if user.ID == group.AdminID {
		status = "admin"
		privacy = true
	} else {
		for _, member := range members {
			if member.ID == user.ID {
				status = member.StatusGroup
				privacy = true
				break
			}
		}
	}

	// if !privacy {
	// 	err = app.writeJSON(w, http.StatusCreated, envelope{
	// 		"privacy":           privacy,
	// 		"group_infos":       group,
	// 		"status":            status,
	// 		"group_member":      []data.User{},
	// 		"invited_members":   []data.User{},
	// 		"suggested_members": []data.User{},
	// 		"events":            []data.Event{},
	// 	}, nil)
	// 	if err != nil {
	// 		app.serverErrorResponse(w, r, err)
	// 		return
	// 	}
	// }

	var acceptedMembers []data.User
	var invitedMembers []data.User
	var suggestedMembers []data.User

	for _, member := range members {
		if member.StatusGroup == "accepted" {
			acceptedMembers = append(acceptedMembers, member)
		}
	}
	//to get suggested user to send invitation if you are admin or accepted member
	if status == "admin" || status == "accepted" {
		users, err := app.models.Users.GetAllUsers()
		if err != nil {
			app.serverErrorResponse(w, r, err)
			return
		}
		if len(members) == 0 {
			suggestedMembers = users
		} else {
			// fmt.Println("members: ", members)
			// fmt.Println("users: ", users)
			for _, userG := range users {
				count := 0
				for _, member := range members {
					if userG.ID == member.ID || userG.ID == group.AdminID {
						count++
						break
						// fmt.Println("op1: ", userG.ID, "=", member.ID, "members:", member)
						// fmt.Println("op2: ", userG.ID, "=", group.AdminID)
					}
				}
				if count == 0 {
					//  fmt.Println("--users--:", users)
					//  fmt.Println("--members--:", members)
					suggestedMembers = append(suggestedMembers, userG)
				}
			}
		}
	}
	//to get invited members if you are admin
	if status == "admin" {
		for _, member := range members {
			if member.StatusGroup == "join" {
				invitedMembers = append(invitedMembers, member)
			}
		}
	}
	//to get events for the group
	listEvent, err := app.models.Events.ListEvent(int(group.ID))
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	//fmt.Println(members, group, status)
	err = app.writeJSON(w, http.StatusCreated, envelope{
		"privacy":           privacy,
		"group_infos":       group,
		"status":            status,
		"group_member":      acceptedMembers,
		"invited_members":   invitedMembers,
		"suggested_members": suggestedMembers,
		"events":            listEvent,
	}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}
