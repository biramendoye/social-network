package main

import (
	"encoding/json"
	"fmt"
	"io"
)

type User struct {
	Email       string `json:"email"`
	Password    string `json:"password"`
	FirstName   string `json:"firstname"`
	LastName    string `json:"lastname"`
	DateOfBirth string `json:"dob"`
	Avatar      string `json:"avatar"`
	Nickname    string `json:"nickname"`
	Bio         string `json:"bio"`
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

type Group struct {
	Title           string `json:"title"`
	Description     string `json:"decription"`
	ImageCouverture string `json:"group_image"`
	AdminID         int64  `json:"admin_id"`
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
