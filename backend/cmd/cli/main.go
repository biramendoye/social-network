package main

import (
	"bytes"
	"fmt"
	"net/http"
	"time"
)

type Post struct {
	Content    string    `json:"content"`
	ImageURL   string    `json:"image"`
	Status     string    `json:"status"`
	CreatedAt  time.Time `json:"createdat"`
	AuthorID   int64     `json:"author_id"`
	AuthorName string    `json:"author_name"`
}

func main() {
	token := Authenticate("bindoye@test.com", "testinG321")
	fmt.Println(token)
}

// func SendPostRequest(model string, i int, url string, jsonData []byte, token string) {
// 	req, err := http.NewRequest(http.MethodPost, url, bytes.NewBuffer(jsonData))
// 	if err != nil {
// 		panic(err)
// 	}

// 	req.Header.Set("Content-Type", "application/json")
// 	if token != "" {
// 		req.Header.Set("Authorization", "Bearer "+token)
// 	}

// 	// Send the request using the default HTTP client
// 	client := &http.Client{}
// 	res, err := client.Do(req)
// 	if err != nil {
// 		panic(err)
// 	}
// 	defer res.Body.Close()

// 	if res.StatusCode == http.StatusCreated {
// 		fmt.Printf("%v [%v] ✅\n", model, i)
// 		return
// 	}

// 	fmt.Printf("%v [%v] ❌\n", model, i)
// 	body, err := ioutil.ReadAll(res.Body)
// 	if err != nil {
// 		fmt.Println("Error reading response body:", err)
// 		return
// 	}
// 	fmt.Println(string(body))
// }

func SendPostRequest(url, bearerToken string, jsonData []byte) (*http.Response, error) {
	// Create a new request using http
	req, err := http.NewRequest(http.MethodPost, url, bytes.NewBuffer(jsonData))
	if err != nil {
		return nil, err
	}
	// Set headers
	if bearerToken != "" {
		req.Header.Set("Content-Type", "application/json")
	}
	req.Header.Set("Authorization", "Bearer "+bearerToken)

	// Send the request using the default HTTP client
	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil {
		return nil, err
	}

	return resp, nil
}
