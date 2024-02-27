package main

import (
	"encoding/json"
	"fmt"
	"io/ioutil"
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

type AuthResponse struct {
	AuthenticationToken struct {
		Token  string `json:"token"`
		Expiry string `json:"expiry"`
	} `json:"authentication_token"`
}

func CreateUser() {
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

	for _, user := range users {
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
		}
	}
}

func Authenticate(email, password string) string {
	jsonData := fmt.Sprintf(`{"password": %q, "email": %q}`, password, email)
	res, err := SendPostRequest("http://localhost:11111/users/register", "", []byte(jsonData))
	if err != nil {
		panic(err)
	}
	defer res.Body.Close()
	body, err := ioutil.ReadAll(res.Body)
	if err != nil {
		panic(err)
	}
	fmt.Println(string(body))
	var response AuthResponse
	err = json.Unmarshal(body, &response)
	if err != nil {
		panic(err)
	}

	return response.AuthenticationToken.Token
}
