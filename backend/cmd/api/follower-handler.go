package main

import "net/http"

func (app *application) RequestFriendshipHandler(w http.ResponseWriter, r *http.Request) {}

func (app *application) UpdateFollowingStatusHandler(w http.ResponseWriter, r *http.Request) {}

func (app *application) UnFollowHandler(w http.ResponseWriter, r *http.Request) {}

func (app *application) ListFollowersHandler(w http.ResponseWriter, r *http.Request) {}

func (app *application) ListFolloweesHandler(w http.ResponseWriter, r *http.Request) {}
