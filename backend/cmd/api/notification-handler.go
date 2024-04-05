package main

import (
	"errors"
	"log/slog"
	"net/http"
	"social-network/internal/data"

	"github.com/gorilla/websocket"
)

type notificationMessage struct {
	userID int
	msg    string
}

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
		// if data in channel
		data := <-app.notifyChan

		app.mutex.RLock()
		if conn, ok := app.notificationClients[data.userID]; ok {
			if err := conn.WriteMessage(websocket.TextMessage, []byte(data.msg)); err != nil {
				app.logger.Error("error sending notification to ", slog.Group("user", "id", data.userID))
			}
		}
		app.mutex.RUnlock()
	}
}
