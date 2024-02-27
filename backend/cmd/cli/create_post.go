package main

import (
	"encoding/json"
	"fmt"
	"net/http"
)

func CreatePost() {
	posts := []Post{
		{
			Content: `Nullam mattis pellentesque tempor. Donec interdum dignissim porta. Proin sit amet efficitur odio, sed interdum magna. 
			Vestibulum semper tellus ut euismod eleifend. Duis fermentum sapien et scelerisque mollis. 
			Quisque egestas massa augue, sed interdum metus volutpat ut. Sed porttitor tincidunt malesuada. 
			Praesent bibendum varius enim sed sollicitudin. Mauris a placerat tellus. Etiam eu quam id nibh facilisis semper auctor a.`,
			Status:   "public",
			ImageURL: "https://avatar.iran.liara.run/public/boy?username=post",
			AuthorID: 1,
		},
		{
			Content: `
			Ut varius eros ut dolor blandit, eget tristique mi scelerisque. Praesent ut enim a nisl accumsan ornare. Suspendisse rhoncus augue. `,
			Status:   "public",
			ImageURL: "https://avatar.iran.liara.run/public/boy?username=robot",
			AuthorID: 2,
		},
		{
			Content: `Nullam mattis pellentesque tempor. Donec interdum dignissim porta. Proin sit amet efficitur odio, sed interdum magna. 
			Vestibulum semper tellus ut euismod eleifend. Duis fermentum sapien et scelerisque mollis. 
			Quisque egestas massa augue, sed interdum metus volutpat ut. Sed porttitor tincidunt malesuada. 
			Praesent bibendum varius enim sed sollicitudin. Mauris a placerat tellus. Etiam eu quam id nibh facilisis semper auctor a.`,
			Status:   "public",
			ImageURL: "https://avatar.iran.liara.run/public/boy?username=musk",
			AuthorID: 3,
		},
	}

	for _, post := range posts {
		jsonValue, _ := json.Marshal(post)

		res, err := SendPostRequest("http://localhost:11111/posts/create", "", jsonValue)
		if err != nil {
			panic(err)
		}
		defer res.Body.Close()

		if res.StatusCode == http.StatusCreated {
			fmt.Printf("user [%v] create a new post ✅\n", post.AuthorID)
		} else {
			fmt.Printf("user failed to create a new post [%v] ❌\n", post.AuthorID)
		}
	}
}
