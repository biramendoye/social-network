package main

import (
	"database/sql"
	"errors"
	"fmt"
	"net/http"
	"strconv"
)

func (app *application) LikePostHandler(w http.ResponseWriter, r *http.Request) {
	post_id, err := strconv.Atoi(r.URL.Query().Get("post-id"))
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}
	exist, err := app.models.Posts.Exist(post_id)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	if !exist {
		app.notFoundResponse(w, r)
	}
	user := app.contextGetUser(r)
	like, err := app.models.Likes.IsLiked(post_id, int(user.ID))
	//Pour ajouter un like
	if err != nil {
		if !errors.Is(err, sql.ErrNoRows) {
			app.serverErrorResponse(w, r, err)
			fmt.Println("------------")
			return
		}
		like.PostID = int64(post_id)
		like.AuthorID = user.ID
		like.AuthorAvatar = user.Avatar
		like.AuthorName = user.FirstName + " " + user.LastName
		like.Liked = true
		err = app.models.Likes.Insert(&like)
		if err != nil {
			fmt.Println("++++++++++++")
			app.serverErrorResponse(w, r, err)
			return
		}

	} else {
		//Pour supprimer un like
		like.Liked = false
		err = app.models.Likes.Delete(post_id, int(user.ID))
		if err != nil {
			app.serverErrorResponse(w, r, err)
			return
		}
	}
	err = app.writeJSON(w, http.StatusCreated, envelope{"like": like}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}

func (app *application) ListLikeHandler(w http.ResponseWriter, r *http.Request) {
	id_post, err := strconv.Atoi(r.URL.Query().Get("post-id"))
	if err != nil {
		app.badRequestResponse(w, r, err)
		return
	}
	exist, err := app.models.Posts.Exist(id_post)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	if !exist {
		app.notFoundResponse(w, r)
	}
	likes, err := app.models.Likes.GetPostLikes(id_post)
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}
	err = app.writeJSON(w, http.StatusOK, envelope{"likes": likes}, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}
