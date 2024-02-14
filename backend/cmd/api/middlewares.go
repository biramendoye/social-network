package main

import (
	"fmt"
	"log/slog"
	"net/http"
)

type Middleware func(http.HandlerFunc) http.HandlerFunc

// Ensures that url can only be requested with a specific method, else returns a 400 Bad Request
func (app *application) Method(m string) Middleware {
	return func(next http.HandlerFunc) http.HandlerFunc {
		return func(w http.ResponseWriter, r *http.Request) {
			if r.Method != m {
				http.Error(w, http.StatusText(http.StatusBadRequest), http.StatusBadRequest)
				return
			}
			next(w, r)
		}
	}
}

// Logs all requests with its path and the time it took to process
func (app *application) Logging() Middleware {
	return func(next http.HandlerFunc) http.HandlerFunc {
		return func(w http.ResponseWriter, r *http.Request) {
			userAttrs := slog.Group("user", "ip", r.RemoteAddr)
			requestAttrs := slog.Group("request", "method", r.Method, "url", r.URL.String(), "proto", r.Proto)

			app.logger.Info("access", userAttrs, requestAttrs)
			next(w, r)
		}
	}
}

func (app *application) RecoverPanic() Middleware {
	return func(next http.HandlerFunc) http.HandlerFunc {
		return func(w http.ResponseWriter, r *http.Request) {
			defer func() {
				if err := recover(); err != nil {
					w.Header().Set("Connection", "Close")
					// app.(fmt.Errorf("%s", err))
					app.serverErrorResponse(w, r, fmt.Errorf("%s", err))
				}
			}()
			next(w, r)
		}
	}
}

// Chain applies middlewares to a http.HandlerFunc
func Chain(handler http.HandlerFunc, middlewares ...Middleware) http.HandlerFunc {
	for _, m := range middlewares {
		handler = m(handler)
	}
	return handler
}
