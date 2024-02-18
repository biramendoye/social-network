package main

import "net/http"

// Define routes
func (app *application) routes() http.Handler {
	router := http.NewServeMux()

	// HEALTH CHECKER
	router.HandleFunc("/healthcheck", Chain(app.healthcheckHandler, app.Method(http.MethodGet)))

	// USERS
	router.HandleFunc("/users/register", Chain(app.userRegisterHandler, app.Method(http.MethodPost)))

	// TOKENS
	router.HandleFunc("/tokens/authentication", Chain(app.createAuthTokenHandler, app.Method(http.MethodPost)))

	return Chain(http.HandlerFunc(router.ServeHTTP), app.RecoverPanic(), app.Logging(), app.EnableCORS(), app.Authenticate())

}
