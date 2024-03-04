package main

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"time"
)

type User struct {
	Email       string    `json:"email"`
	Password    string    `json:"password"`
	FirstName   string    `json:"firstname"`
	LastName    string    `json:"lastname"`
	DateOfBirth time.Time `json:"dob"`
	Avatar      string    `json:"avatar"`
	Nickname    string    `json:"nickname"`
	Bio         string    `json:"bio"`
}

type Post struct {
	Content  string `json:"content"`
	ImageURL string `json:"image"`
	Status   string `json:"status"`
}

type AuthResponse struct {
	AuthenticationToken struct {
		Token  string `json:"token"`
		Expiry string `json:"expiry"`
	} `json:"authentication_token"`
}

func CreateUser(user User) {
	jsonValue, _ := json.Marshal(user)
	res, err := SendPostRequest("http://localhost:11111/users/register", "", jsonValue)
	if err != nil {
		panic(err)
	}
	defer res.Body.Close()

	if res.StatusCode == http.StatusCreated {
		fmt.Printf("[%v] ✅\n", user.Email)
	} else {
		fmt.Printf("[%v] ❌\n", user.Email)
		fmt.Println()
	}
}

func Authenticate(email, password string) string {
	jsonData := fmt.Sprintf(`{"password": %q, "email": %q}`, password, email)
	res, err := SendPostRequest("http://localhost:11111/users/login", "", []byte(jsonData))
	if err != nil {
		panic(err)
	}
	defer res.Body.Close()
	body, err := io.ReadAll(res.Body)
	if err != nil {
		panic(err)
	}

	var response AuthResponse
	err = json.Unmarshal(body, &response)
	if err != nil {
		panic(err)
	}

	return response.AuthenticationToken.Token
}

func CreatePost(post Post, token string) {
	jsonValue, _ := json.Marshal(post)

	res, err := SendPostRequest("http://localhost:11111/posts/create", token, jsonValue)
	if err != nil {
		panic(err)
	}
	defer res.Body.Close()

	if res.StatusCode == http.StatusCreated {
		fmt.Println(" create a new post ✅")
	} else {
		fmt.Println("failed to create a new post ❌")
		body, err := io.ReadAll(res.Body)
		if err != nil {
			panic(err)
		}
		fmt.Println(string(body))
	}
}
