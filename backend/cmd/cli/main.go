package main

import (
	"bytes"
	"fmt"
	"net/http"
	"os"
	"time"
)

func main() {
	args := os.Args[1:]
	if len(args) == 2 {
		fmt.Println("TOKEN", Authenticate(args[0], args[1]))
		return
	}
	users := []User{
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

	// userposts := map[int][]Post{
	// 	1: {
	// 		{
	// 			Content: `Nullam mattis pellentesque tempor. Donec interdum dignissim porta. Proin sit amet efficitur odio, sed interdum magna.
	// 			Vestibulum semper tellus ut euismod eleifend. Duis fermentum sapien et scelerisque mollis.
	// 			Quisque egestas massa augue, sed interdum metus volutpat ut. Sed porttitor tincidunt malesuada.
	// 			Praesent bibendum varius enim sed sollicitudin. Mauris a placerat tellus. Etiam eu quam id nibh facilisis semper auctor a.`,
	// 			Status:   "public",
	// 			ImageURL: "https://avatar.iran.liara.run/public/boy?username=post",
	// 		},
	// 		{
	// 			Content: `Malcolm X, born Malcolm Little on May 19, 1925, in Omaha, Nebraska, was a pivotal figure
	// 			in the African American civil rights movement and a prominent human rights activist.
	// 			He was known for his advocacy of Black empowerment and the promotion of Islam within the Black community. `,
	// 			Status:   "public",
	// 			ImageURL: "https://loremflickr.com/320/240/black,muslim",
	// 		},
	// 	},
	// 	2: {
	// 		{
	// 			Content: `
	// 			Ut varius eros ut dolor blandit, eget tristique mi scelerisque. Praesent ut enim a nisl accumsan ornare. Suspendisse rhoncus augue. `,
	// 			Status:   "public",
	// 			ImageURL: "https://loremflickr.com/320/240/africa",
	// 		},
	// 		{
	// 			Content:  `Improving your Go programming skills involves understanding the language's unique features, employing best practices, and engaging with the Go community. Here are some strategies and examples to help you enhance your Go skills:`,
	// 			Status:   "private",
	// 			ImageURL: "https://loremflickr.com/320/240/coding",
	// 		},
	// 		{
	// 			Content: `Jihadism is a term used to describe a subset of Sunni Islamists who advocate for violence to achieve their political and religious objectives. The term "jihadist" distinguishes these violent extremists from other Islamists who may advocate for non-violent means to establish Islamic governance.
	// 			`,
	// 			Status:   "private",
	// 			ImageURL: "https://loremflickr.com/320/240/mecca",
	// 		},
	// 	},
	// 	3: {
	// 		{
	// 			Content: `Nullam mattis pellentesque tempor. Donec interdum dignissim porta. Proin sit amet efficitur odio, sed interdum magna.
	// 			Vestibulum semper tellus ut euismod eleifend. Duis fermentum sapien et scelerisque mollis.
	// 			Quisque egestas massa augue, sed interdum metus volutpat ut. Sed porttitor tincidunt malesuada.
	// 			Praesent bibendum varius enim sed sollicitudin. Mauris a placerat tellus. Etiam eu quam id nibh facilisis semper auctor a.`,
	// 			Status:   "public",
	// 			ImageURL: "https://avatar.iran.liara.run/public/boy?username=musk",
	// 		},
	// 	},
	// }

	for _, user := range users {
		CreateUser(user)
		// token := Authenticate(user.Email, user.Password)

		<-time.After(time.Second)

		// for _, post := range userposts[i+1] {
		// 	CreatePost(post, token)
		// }
	}
}

func SendPostRequest(url, bearerToken string, jsonData []byte) (*http.Response, error) {
	// Create a new request using http
	req, err := http.NewRequest(http.MethodPost, url, bytes.NewBuffer(jsonData))
	if err != nil {
		return nil, err
	}
	// Set headers
	req.Header.Set("Content-Type", "application/json")
	if bearerToken != "" {
		req.Header.Set("Authorization", "Bearer "+bearerToken)
	}

	// Send the request using the default HTTP client
	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil {
		return nil, err
	}

	return resp, nil
}
