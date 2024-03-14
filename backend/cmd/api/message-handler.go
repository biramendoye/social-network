package main

import "net/http"

func (app *application) sendMessageHandler(w http.ResponseWriter, r *http.Request) {}

func (app *application) getPrivateMessagesHandler(w http.ResponseWriter, r *http.Request) {}

func (app *application) getGroupMessageHandler(w http.ResponseWriter, r *http.Request) {}
