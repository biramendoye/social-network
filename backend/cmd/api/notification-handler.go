package main

import (
	"errors"
	"net/http"
	"social-network/internal/data"

	"github.com/gorilla/websocket"
)

func (app *application) getNotificationHandler(w http.ResponseWriter, r *http.Request) {}

func (app *application) socketNotificationHandler(w http.ResponseWriter, r *http.Request) {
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
	app.notificationClients[int(user.ID)] = conn
	app.mutex.RUnlock()

	defer func() {
		app.mutex.RLock()
		delete(app.notificationClients, int(user.ID))
		app.mutex.RUnlock()

		conn.Close()
	}()

	for {
		_, _, err = conn.ReadMessage()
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
	}
}
