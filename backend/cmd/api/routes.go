package main

import "net/http"

// Define routes
func (app *application) routes() http.Handler {
	router := http.NewServeMux()

	// USERS
	router.HandleFunc("/users/register", Chain(app.userRegisterHandler, app.Method(http.MethodPost)))
	router.HandleFunc("/users/login", Chain(app.createAuthTokenHandler, app.Method(http.MethodPost)))
	router.HandleFunc("/posts/create", Chain(app.createPostHandler, app.Method(http.MethodPost), app.MustAuth()))

	return Chain(http.HandlerFunc(router.ServeHTTP), app.RecoverPanic(), app.Logging(), app.EnableCORS(), app.Authenticate())

}
