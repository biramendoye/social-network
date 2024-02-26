package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"social-network/internal/data"
	"time"
)

type Post struct {
	ID         int64     `json:"id"`
	Content    string    `json:"content"`
	ImageURL   string    `json:"image"`
	Status     string    `json:"status"`
	CreatedAt  time.Time `json:"createdat"`
	AuthorID   int64     `json:"author_id"`
	AuthorName string    `json:"author_name"`
}

func main() {
	insertTestUsers()

}

func insertTestUsers() {
	users := []data.User{
		{
			Email:       "bindoye@test.com",
			Password:    "testinG321",
			FirstName:   "Birame",
			LastName:    "NDOYE",
			DateOfBirth: time.Now().AddDate(-20, 0, 0),
			Avatar:      "https://avatar.iran.liara.run/public/boy?username=Bin",
			Nickname:    "bindoye",
			Bio:         "Nam sit amet elit ut enim tempor cursus quis sit amet purus.",
		},
		{
			Email:       "amadoutidiallo@test.com",
			Password:    "testinG321",
			FirstName:   "Amadou Tidiane",
			LastName:    "DIALLO",
			DateOfBirth: time.Now().AddDate(-43, -1, 3),
			Avatar:      "https://avatar.iran.liara.run/public/boy?username=ama ",
			Nickname:    "amadoutidiallo",
			Bio:         "Nam sit amet elit ut enim tempor cursus quis sit amet purus.",
		},
		{
			Email:       "mouhameddiouf@test.com",
			Password:    "testinG321",
			FirstName:   "Mouhamed",
			LastName:    "DIOUF",
			DateOfBirth: time.Now().AddDate(-18, 9, 31),
			Avatar:      "https://avatar.iran.liara.run/public/boy?username=mou",
			Nickname:    "mouhameddiouf",
			Bio:         "Nam sit amet elit ut enim tempor cursus quis sit amet purus.",
		},
	}

	for _, user := range users {
		jsonValue, _ := json.Marshal(user)
		response, err := http.Post("http://localhost:11111/users/register", "application/json", bytes.NewBuffer(jsonValue))
		if err != nil {
			fmt.Println("Error:", err)
			break
		}
		defer response.Body.Close()
	}
}

func insertDummyPost() {
	posts := []data.Post{
		{
			Content: `Nullam mattis pellentesque tempor. Donec interdum dignissim porta. Proin sit amet efficitur odio, sed interdum magna. 
			Vestibulum semper tellus ut euismod eleifend. Duis fermentum sapien et scelerisque mollis. 
			Quisque egestas massa augue, sed interdum metus volutpat ut. Sed porttitor tincidunt malesuada. 
			Praesent bibendum varius enim sed sollicitudin. Mauris a placerat tellus. Etiam eu quam id nibh facilisis semper auctor a.`,
			Status:   "public",
			ImageURL: "http://example.com/image1.jpg",
			AuthorID: 1,
		},
		{
			Content: `
			Ut varius eros ut dolor blandit, eget tristique mi scelerisque. Praesent ut enim a nisl accumsan ornare. Suspendisse rhoncus augue. `,
			Status:   "public",
			ImageURL: "http://example.com/image2.jpg",
			AuthorID: 2,
		},
		{
			Content: `Nullam mattis pellentesque tempor. Donec interdum dignissim porta. Proin sit amet efficitur odio, sed interdum magna. 
			Vestibulum semper tellus ut euismod eleifend. Duis fermentum sapien et scelerisque mollis. 
			Quisque egestas massa augue, sed interdum metus volutpat ut. Sed porttitor tincidunt malesuada. 
			Praesent bibendum varius enim sed sollicitudin. Mauris a placerat tellus. Etiam eu quam id nibh facilisis semper auctor a.`,
			Status:   "public",
			ImageURL: "http://example.com/image3.jpg",
			AuthorID: 3,
		},
	}

	for _, post := range posts {
		jsonValue, _ := json.Marshal(post)
		response, err := http.Post("http://localhost:11111/posts/create", "application/json", bytes.NewBuffer(jsonValue))
		if err != nil {
			fmt.Println("Error:", err)
			return
		}
		defer response.Body.Close()

		fmt.Println("Status:", response.Status)
	}
}
