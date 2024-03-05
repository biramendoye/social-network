package main

import "net/http"

// Define routes
func (app *application) routes() http.Handler {
	router := http.NewServeMux()

	// USERS
	router.HandleFunc("/users/register", Chain(app.userRegisterHandler, app.Method(http.MethodPost)))
	router.HandleFunc("/users/login", Chain(app.createAuthTokenHandler, app.Method(http.MethodPost)))
	router.HandleFunc("/users/posts", Chain(app.getUserPostsHandler, app.MustAuth(), app.Method(http.MethodGet)))
	router.HandleFunc("/users/list", Chain(app.listUsersHandlers, app.MustAuth(), app.Method(http.MethodGet)))

	// POSTS
	router.HandleFunc("/posts/create", Chain(app.createPostHandler, app.MustAuth(), app.Method(http.MethodPost)))
	router.HandleFunc("/posts/list", Chain(app.listPostsHandler, app.MustAuth(), app.Method(http.MethodGet)))

	// COMMENTS
	router.HandleFunc("/comments/create", Chain(app.addCommentHandler, app.MustAuth(), app.Method(http.MethodPost)))
	router.HandleFunc("/comments/list", Chain(app.listCommentHandler, app.MustAuth(), app.Method(http.MethodGet)))

	// Likes
	router.HandleFunc("/likes", Chain(app.LikePostHandler, app.MustAuth(), app.Method(http.MethodPost)))
	router.HandleFunc("/likes/list", Chain(app.ListLikeHandler, app.MustAuth(), app.Method(http.MethodGet)))

	// FOLLOWERS
	router.HandleFunc("/followers/follow", Chain(app.requestFriendshipHandler, app.MustAuth(), app.Method(http.MethodPost)))
	router.HandleFunc("/followers/status", Chain(app.updateFollowingStatusHandler, app.MustAuth(), app.Method(http.MethodPut)))
	router.HandleFunc("/followers/list", Chain(app.ListFollowersHandler, app.MustAuth(), app.Method(http.MethodGet)))
	router.HandleFunc("/followers/list/followees", Chain(app.ListFolloweesHandler, app.MustAuth(), app.Method(http.MethodGet)))
	router.HandleFunc("/followers/unfollow", Chain(app.UnFollowHandler, app.MustAuth(), app.Method(http.MethodPost)))

	// images files
	fileServer := http.FileServer(http.Dir(app.config.imagesFolder))
	router.Handle("/static/", http.StripPrefix("/static", fileServer))

	//GROUPS
	router.HandleFunc("/groups/create", Chain(app.createGroupHandler, app.MustAuth(), app.Method(http.MethodPost)))
    // router.HandleFunc("/groups/list", Chain(app.listGroupsHandler, app.MustAuth(), app.Method(http.MethodGet)))


	return Chain(http.HandlerFunc(router.ServeHTTP), app.RecoverPanic(), app.EnableCORS(), app.Authenticate())
}
