package main

import "net/http"

// Define routes
func (app *application) routes() http.Handler {
	router := http.NewServeMux()

	// HEALTH CHECKER
	router.HandleFunc("/healthcheck", Chain(app.healthcheckHandler, app.Method(http.MethodGet)))

	// OTHER ROUTES GOES HERE

	return Chain(http.HandlerFunc(router.ServeHTTP), app.RecoverPanic(), app.Logging())

}
