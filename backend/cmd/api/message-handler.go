package main

import (
	"encoding/json"
	"errors"
	"log/slog"
	"net/http"
	"social-network/internal/data"
	"strconv"

	"github.com/gorilla/websocket"
)

func (app *application) socketMessageHandler(w http.ResponseWriter, r *http.Request) {
	user := app.contextGetUser(r)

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

	// TODO notify users a userID is online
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
			Message  string `json:"message"`
			UserID   string `json:"user_id"`
			GroupID  string `json:"group_id"`
			IsTyping bool   `json:"istyping"`
		}

		// checking error *************
		if err := json.Unmarshal(data, &input); err != nil {
			app.logger.Warn("failed to parse socket message", slog.Group("client", "ip", conn.RemoteAddr().String(), "user_id", user.ID))
			continue
		}

		receiverID, err := strconv.Atoi(input.UserID)
		if err != nil {
			app.logger.Warn("bad socket message", slog.Group("error", "user_id", "user ID is not a number"))
			continue
		}
		groupID, err := strconv.Atoi(input.GroupID)
		if err != nil {
			app.logger.Warn("bad socket message", slog.Group("error", "group_id", "group ID is not a number"))
			continue
		}
		if input.Message == "" {
			app.logger.Warn("bad socket message", slog.Group("error", "message", "empty message"))
			continue
		}
		// *************

		if receiverID != 0 {
			if err := conn.WriteMessage(websocket.TextMessage, data); err != nil {
				app.logger.Error("error sending message", slog.Group("user", "id", receiverID))
				continue
			}

			// Save to DB
			app.saveMessage(input.Message, receiverID, int(user.ID), "private")
		}
		if groupID != 0 {
			// send a socket message to all users of the group
			// get all members of the group
			app.saveMessage(input.Message, groupID, int(user.ID), "group")
		}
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
	
	app.models.Messages.GetChatList(user.ID)
}
