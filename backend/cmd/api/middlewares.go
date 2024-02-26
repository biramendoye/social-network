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
// Logs all requests with its path and the time it took to process
func (app *application) CorsMiddleware() Middleware {
	return func(next http.HandlerFunc) http.HandlerFunc {
		return func(w http.ResponseWriter, r *http.Request) {
			// Autoriser les requêtes depuis n'importe quelle origine
		w.Header().Set("Access-Control-Allow-Origin", "*")

		// Autoriser les méthodes que votre application utilise (GET, POST, etc.)
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")

		// Autoriser les en-têtes spécifiques dont votre application a besoin
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")

		// Autoriser les cookies (si nécessaire)
		w.Header().Set("Access-Control-Allow-Credentials", "true")

		// Gérer la pré-requête CORS (OPTIONS)
		if r.Method == "OPTIONS" {
			w.WriteHeader(http.StatusOK)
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

func (app *application) Authenticate() Middleware {
	return func(next http.HandlerFunc) http.HandlerFunc {
		return func(w http.ResponseWriter, r *http.Request) {
			w.Header().Add("Vary", "Authorization")

			authorizationHeader := r.Header.Get("Authorization")

			if authorizationHeader == "" {
				r = app.contextSetUser(r, data.AnonymousUser)
				next.ServeHTTP(w, r)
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

			next.ServeHTTP(w, r)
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
			w.Header().Set("Access-Control-Allow-Origin", "*")
			next(w, r)
		}
	}
}
