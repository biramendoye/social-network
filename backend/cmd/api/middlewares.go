package main

import (
	"errors"
	"fmt"
	"log/slog"
	"net/http"
	"social-network/internal/data"
	"social-network/internal/validator"
	"strings"
)

type Middleware func(http.HandlerFunc) http.HandlerFunc

// Ensures that url can only be requested with a specific method, else returns a 400 Bad Request
func (app *application) Method(m string) Middleware {
	return func(next http.HandlerFunc) http.HandlerFunc {
		return func(w http.ResponseWriter, r *http.Request) {
			if r.Method != m {
				app.methodNotAllowedResponse(w, r)
				return
			}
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

func (app *application) Authenticate() Middleware {
	return func(next http.HandlerFunc) http.HandlerFunc {
		return func(w http.ResponseWriter, r *http.Request) {
			userAttrs := slog.Group("user", "ip", r.RemoteAddr)
			requestAttrs := slog.Group("request", "method", r.Method, "url", r.URL.String(), "proto", r.Proto)
			app.logger.Info("access", userAttrs, requestAttrs)

			w.Header().Add("Vary", "Authorization")

			authorizationHeader := r.Header.Get("Authorization")

			if authorizationHeader == "" {
				r = app.contextSetUser(r, data.AnonymousUser)
				next(w, r)
				return
			}

			headerParts := strings.Split(authorizationHeader, " ")
			if len(headerParts) != 2 || headerParts[0] != "Bearer" {
				app.invalidAuthenticationTokenResponse(w, r)
				return
			}

			token := headerParts[1]

			v := validator.New()

			if data.ValidateTokenPlaintext(v, token); !v.Valid() {
				app.invalidAuthenticationTokenResponse(w, r)
				return
			}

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

			r = app.contextSetUser(r, user)
			next(w, r)
		}
	}
}

// MustAuth determines whether  the request should continue or not
func (app *application) MustAuth() Middleware {
	return func(next http.HandlerFunc) http.HandlerFunc {
		return func(w http.ResponseWriter, r *http.Request) {
			user := app.contextGetUser(r)

			if user.IsAnonymous() {
				app.authenticationRequiredResponse(w, r)
				return
			}
			next(w, r)
		}
	}
}

func (app *application) EnableCORS() Middleware {
	return func(next http.HandlerFunc) http.HandlerFunc {
		return func(w http.ResponseWriter, r *http.Request) {
			w.Header().Add("Vary", "Access-Control-Request-Method")
			w.Header().Set("Access-Control-Allow-Origin", "*")

			if r.Method == http.MethodOptions && r.Header.Get("Access-Control-Request-Method") != "" {
				w.Header().Set("Access-Control-Allow-Methods", "OPTIONS, PUT, PATCH, DELETE, POST")
				w.Header().Set("Access-Control-Allow-Headers", "Authorization, Content-Type")
				w.WriteHeader(http.StatusOK)
				return
			}

			next(w, r)
		}
	}
}
