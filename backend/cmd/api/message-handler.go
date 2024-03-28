package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"log/slog"
	"net/http"
	"social-network/internal/data"
	"strconv"
	"strings"

	"github.com/gorilla/websocket"
)

func (app *application) socketMessageHandler(w http.ResponseWriter, r *http.Request) {
	token := r.URL.Query().Get("token")
	user, err := app.models.Users.GetForToken(token)
	if err != nil {
		switch {
		case errors.Is(err, data.ErrRecordNotFound):
			app.invalidAuthenticationTokenResponse(w, r)
		default:
			app.serverErrorResponse(w, r, err)
		}
		return
	}

	conn, err := app.upgrader.Upgrade(w, r, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	app.mutex.RLock()
	app.clients[int(user.ID)] = conn
	app.mutex.RUnlock()

	defer func() {
		app.mutex.RLock()
		delete(app.clients, int(user.ID))
		app.mutex.RUnlock()

		conn.Close()
	}()

	// TODO HANDLE CONN
	app.logger.Info("new socket connection", slog.Group("client", "ip", conn.RemoteAddr().String()))

	// TODO notify users that userID is now online

	for {
		_, data, err := conn.ReadMessage()
		if err != nil {
			// TODO update user online status
			if websocket.IsCloseError(err, websocket.CloseNormalClosure, websocket.CloseGoingAway) {
				app.logger.Info("connection closed")
				conn.WriteMessage(websocket.CloseMessage, websocket.FormatCloseMessage(websocket.CloseNormalClosure, ""))
			} else {
				app.logger.Error("error reading message", "error", err.Error())
			}
			break
		}

		var input struct {
			Message    string `json:"message"`
			ReceiverID int    `json:"receiver_id"`
			GroupID    int    `json:"group_id"`
			Entity     string `json:"entity"`
		}

		// checking error *************
		if err := json.Unmarshal(data, &input); err != nil {
			app.logger.Warn("failed to parse socket message", slog.Group("client", "ip", conn.RemoteAddr().String(), "user_id", user.ID), "error", err)
			continue
		}

		if strings.TrimSpace(input.Message) == "" {
			app.logger.Warn("bad socket message", slog.Group("error", "message", "empty message"))
			continue
		}
		// *************

		fmt.Printf("\nNEW MESSAGE SOCKET %v, %v => %v >> %v\n\n", input.ReceiverID, input.GroupID, input.Message, input.Entity)

		// sending message
		if input.ReceiverID != 0 && input.Entity == "PRIVATE" {
			jsonData := app.toJSON(input.ReceiverID, 0, input.Message, "PRIVATE")
			if err := conn.WriteMessage(websocket.TextMessage, jsonData); err != nil {
				app.logger.Error("error sending message", slog.Group("user", "id", user.ID))
				continue
			}

			fmt.Println("here")
			if receiverConn, ok := app.clients[input.ReceiverID]; ok {
				if err := receiverConn.WriteMessage(websocket.TextMessage, data); err != nil {
					app.logger.Error("error sending message to ", slog.Group("user", "id", input.ReceiverID))
					continue
				}
			}

			app.saveMessage(input.Message, input.ReceiverID, int(user.ID), "private")
		}

		if input.GroupID != 0 && input.Entity == "GROUP" {
			// get all members of the group
			groupMembers, err := app.models.Groups.GetMembersInfo(input.GroupID)
			if err != nil {
				app.serverErrorResponse(w, r, err)
				return
			}

			// send a socket message to all users of the group
			for _, member := range groupMembers {
				if receiverConn, ok := app.clients[int(member.ID)]; ok {
					jsonData := app.toJSON(int(member.ID), input.GroupID, input.Message, "GROUP")
					if err := receiverConn.WriteMessage(websocket.TextMessage, jsonData); err != nil {
						app.logger.Error("error sending message to ", slog.Group("user", "id", input.ReceiverID))
						continue
					}
				}
			}
			app.saveMessage(input.Message, input.GroupID, int(user.ID), "group")
		}
		// *************
	}
}

func (app *application) getPrivateMessagesHandler(w http.ResponseWriter, r *http.Request) {
	userID, err := strconv.Atoi(r.URL.Path[len("/chat/private/"):])
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}

	user := app.contextGetUser(r)

	messages, err := app.models.Messages.GetPrivateMessages(user.ID, int64(userID))

	if err != nil {
		switch {
		case errors.Is(err, data.ErrRecordNotFound):
			app.notFoundResponse(w, r)
		default:
			app.serverErrorResponse(w, r, err)
		}
		return
	}

	err = app.writeJSON(w, http.StatusOK, envelope{"messages": messages}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

func (app *application) getGroupMessageHandler(w http.ResponseWriter, r *http.Request) {
	groupID, err := strconv.Atoi(r.URL.Path[len("/chat/group/"):])
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}

	messages, err := app.models.Messages.GetGroupMessages(int64(groupID))
	if err != nil {
		switch {
		case errors.Is(err, data.ErrRecordNotFound):
			app.notFoundResponse(w, r)
		default:
			app.serverErrorResponse(w, r, err)
		}
		return
	}

	err = app.writeJSON(w, http.StatusOK, envelope{"messages": messages}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

func (app *application) getChatList(w http.ResponseWriter, r *http.Request) {
	user := app.contextGetUser(r)

	allfriends, err := app.models.Followers.AllFriends(user.ID)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	groups, err := app.models.Groups.GetGroups(int(user.ID))
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	chatList, err := app.models.Messages.GetChatList(user.ID)
	if err != nil {
		fmt.Println("here")

		app.serverErrorResponse(w, r, err)
		return
	}

	var find bool
	for _, friend := range allfriends {
		for _, user := range chatList {
			if friend.EntityID == user.EntityID {
				find = true
			}
		}

		if !find {
			chatList = append(chatList, friend)
		}

		find = false
	}

	for _, group := range groups {
		for _, user := range chatList {
			if group.ID == user.EntityID && user.Type == "GROUP" {
				find = true
			}
		}

		if !find {
			chatList = append(chatList, &data.Chat{
				EntityID: group.ID,
				Type:     "GROUP",
				Name:     group.Title,
				Avatar:   group.ImageCouverture,
			})
		}

		find = false

	}

	err = app.writeJSON(w, http.StatusOK, envelope{"chats": chatList}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
}
