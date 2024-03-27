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
	router.HandleFunc("/users/update", Chain(app.updateUserProfileHandler, app.MustAuth(), app.Method(http.MethodPost)))
	router.HandleFunc("/users/profile/", Chain(app.getUserProfileHandler, app.MustAuth(), app.Method(http.MethodGet)))

	// POSTS
	router.HandleFunc("/posts/create", Chain(app.createPostHandler, app.MustAuth(), app.Method(http.MethodPost)))
	router.HandleFunc("/posts/list", Chain(app.listPostsHandler, app.MustAuth(), app.Method(http.MethodGet)))

	// COMMENTS
	router.HandleFunc("/comments/create", Chain(app.addCommentHandler, app.MustAuth(), app.Method(http.MethodPost)))
	router.HandleFunc("/comments/list", Chain(app.listCommentHandler, app.MustAuth(), app.Method(http.MethodGet)))

	// LIKES
	router.HandleFunc("/likes", Chain(app.LikePostHandler, app.MustAuth(), app.Method(http.MethodPost)))
	router.HandleFunc("/likes/list", Chain(app.ListLikeHandler, app.MustAuth(), app.Method(http.MethodGet)))

	// FOLLOWERS
	router.HandleFunc("/followers/follow", Chain(app.requestFriendshipHandler, app.MustAuth(), app.Method(http.MethodPost)))
	router.HandleFunc("/followers/status", Chain(app.updateFollowingStatusHandler, app.MustAuth(), app.Method(http.MethodPut)))
	router.HandleFunc("/followers/list", Chain(app.ListFollowersHandler, app.MustAuth(), app.Method(http.MethodGet)))
	router.HandleFunc("/followers/list/followees", Chain(app.ListFolloweesHandler, app.MustAuth(), app.Method(http.MethodGet)))
	router.HandleFunc("/followers/unfollow", Chain(app.UnFollowHandler, app.MustAuth(), app.Method(http.MethodDelete)))
	router.HandleFunc("/followers/pending", Chain(app.getAllRequestFriendshipHandler, app.MustAuth(), app.Method(http.MethodGet)))

	// GROUPS
	router.HandleFunc("/groups/create", Chain(app.CreateGroupHandler, app.MustAuth(), app.Method(http.MethodPost)))
	router.HandleFunc("/groups/demand/member", Chain(app.DemandJoinGroupHandler, app.MustAuth(), app.Method(http.MethodGet)))
	router.HandleFunc("/groups/invite/member", Chain(app.InviteJoinGroupHandler, app.MustAuth(), app.Method(http.MethodGet)))
	router.HandleFunc("/groups/response/admin", Chain(app.ResponseJoinByAdminHandler, app.MustAuth(), app.Method(http.MethodGet)))
	router.HandleFunc("/groups/response/user", Chain(app.ResponseJoinByUserHandler, app.MustAuth(), app.Method(http.MethodGet)))
	router.HandleFunc("/groups/list/accepted-group", Chain(app.ListAcceptedGroupHandler, app.MustAuth(), app.Method(http.MethodGet)))
	router.HandleFunc("/groups/list/demand-group", Chain(app.ListDemandGroupHandler, app.MustAuth(), app.Method(http.MethodGet)))
	router.HandleFunc("/groups/list/suggested-group", Chain(app.ListSuggestedGroupHandler, app.MustAuth(), app.Method(http.MethodGet)))
	router.HandleFunc("/groups/list/members", Chain(app.ListMemberGroupHandler, app.MustAuth(), app.Method(http.MethodGet)))
	
	//EVENTS
	router.HandleFunc("/event/info", Chain(app.ParticipantEventHandler, app.MustAuth(), app.Method(http.MethodGet)))
	router.HandleFunc("/event/participate", Chain(app.ParticipateEventHandler, app.MustAuth(), app.Method(http.MethodGet)))
	router.HandleFunc("/event/create", Chain(app.CreateEventHandler, app.MustAuth(), app.Method(http.MethodPost)))

	//EVENTS
	router.HandleFunc("/events/create", Chain(app.createEventHandler, app.MustAuth(), app.Method(http.MethodPost)))
	router.HandleFunc("/events/list", Chain(app.listEventsHandler, app.MustAuth(), app.Method(http.MethodGet)))


	// NOTIFICATIONS
	router.HandleFunc("/notifications", Chain(app.getNotificationHandler, app.Method(http.MethodGet)))

	// MESSAGES
	router.HandleFunc("/chat/ws", Chain(app.socketMessageHandler, app.Method(http.MethodGet)))
	router.HandleFunc("/chat/private/", Chain(app.getPrivateMessagesHandler, app.MustAuth(), app.Method(http.MethodGet)))
	router.HandleFunc("/chat/group/", Chain(app.getGroupMessageHandler, app.MustAuth(), app.Method(http.MethodGet)))
	router.HandleFunc("/chat/list", Chain(app.getChatList, app.MustAuth(), app.Method(http.MethodGet)))

	// STATIC FILES
	fileServer := http.FileServer(http.Dir(app.config.imagesFolder))
	router.Handle("/static/", http.StripPrefix("/static", fileServer))

	return Chain(http.HandlerFunc(router.ServeHTTP), app.RecoverPanic(), app.Authenticate(), app.EnableCORS())
}
