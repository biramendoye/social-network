package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"os/exec"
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
			DateOfBirth: "2000-12-01",
			Avatar:      "./cmd/cli/img/users/birame.png",
			Nickname:    "bindoye",
			Bio:         "Nam sit amet elit ut enim tempor cursus quis sit amet purus.",
		},
		{
			Email:       "amadoutidiallo@test.com",
			Password:    "testinG321",
			FirstName:   "Amadou Tidiane",
			LastName:    "DIALLO",
			DateOfBirth: "1997-03-11",
			Avatar:      "./cmd/cli/img/users/amadou.jpg",
			Nickname:    "amadoutidiallo",
			Bio:         "Nam sit amet elit ut enim tempor cursus quis sit amet purus.",
		},
		{
			Email:       "mouhameddiouf@test.com",
			Password:    "testinG321",
			FirstName:   "Mouhamed",
			LastName:    "DIOUF",
			DateOfBirth: "1968-05-11",
			Avatar:      "./cmd/cli/img/users/mouhamed.jpg",
			Nickname:    "mouhameddiouf",
			Bio:         "Nam sit amet elit ut enim tempor cursus quis sit amet purus.",
		},
		{
			Email:       "amadouhampate@test.com",
			Password:    "testinG321",
			FirstName:   "Amadou Hampaté",
			LastName:    "BA",
			DateOfBirth: "1979-11-14",
			Avatar:      "",
			Nickname:    "hampate",
			Bio:         "",
		},
		{
			Email:       "abdoulaye@test.com",
			Password:    "testinG321",
			FirstName:   "Abdoulaye",
			LastName:    "DIALLO",
			DateOfBirth: "1990-07-28",
			Avatar:      "",
			Nickname:    "abdoulaye",
			Bio:         "",
		},
		{
			Email:       "amadouhampate@test.com",
			Password:    "testinG321",
			FirstName:   "Ahmadou",
			LastName:    "BARRY",
			DateOfBirth: "1999-11-14",
			Avatar:      "",
			Nickname:    "ahbarry",
			Bio:         "",
		},
	}

	userposts := map[int][]Post{
		1: {
			{
				Content: `Africa, a continent rich in diversity and history, is home to a myriad of cultures, landscapes, and wildlife. 
				From the majestic mountains of the Atlas to the sprawling savannahs, Africa's beauty is unparalleled. 
				From the bustling cities of Lagos and Nairobi to the serene tranquility of the Sahara, Africa offers a unique blend of urban sophistication and natural wonders. 
				This vibrant continent is a testament to human resilience, showcasing the strength and creativity of its people.`,
				Status:   "public",
				ImageURL: "./cmd/cli/img/posts/africa.jpg",
			},
			{
				Content: `Malcolm X, born Malcolm Little on May 19, 1925, in Omaha, Nebraska, was a pivotal figure
				in the African American civil rights movement and a prominent human rights activist.
				He was known for his advocacy of Black empowerment and the promotion of Islam within the Black community. `,
				Status:   "public",
				ImageURL: "./cmd/cli/img/posts/malcolm.jpg",
			},
		},
		2: {
			{
				Content: `Senegal faces political turmoil with the postponement of the presidential election by President Macky Sall, sparking protests and clashes. 
				Amidst fears of organized forces threatening the country, the government seeks to mediate, while opposition demands the restoration of the electoral timetable.
				 `,
				Status:   "public",
				ImageURL: "./cmd/cli/img/posts/senegal.jpg",
			},
			{
				Content:  `Improving your Go programming skills involves understanding the language's unique features, employing best practices, and engaging with the Go community. Here are some strategies and examples to help you enhance your Go skills:`,
				Status:   "private",
				ImageURL: "./cmd/cli/img/posts/gopher.jpg",
			},
			{
				Content: `Jihadism is a term used to describe a subset of Sunni Islamists who advocate for violence to achieve their political and religious objectives. The term "jihadist" distinguishes these violent extremists from other Islamists who may advocate for non-violent means to establish Islamic governance.
				`,
				Status:   "private",
				ImageURL: "./cmd/cli/img/posts/aqsa.jpg",
			},
		},
		3: {
			{
				Content: `The future of technology is promising but fraught with challenges. 
				As we navigate through the rapid changes and convergences, 
				the emergence of game-changers like ChatGPT and the growth of the bioeconomy with CRISPR gene editing are transforming our w`,
				Status:   "public",
				ImageURL: "./cmd/cli/img/posts/chatgpt.jpg",
			},
		},
	}

	for i, user := range users {
		RegisterUser(user)

		token := Authenticate(user.Email, user.Password)

		<-time.After(time.Second)

		for _, post := range userposts[i+1] {
			CreatePost(post, token)
		}
	}
}

func SendPostRequest(url, bearerToken string, jsonData []byte) (*http.Response, error) {
	req, err := http.NewRequest(http.MethodPost, url, bytes.NewBuffer(jsonData))
	if err != nil {
		return nil, err
	}
	// Set headers
	req.Header.Set("Content-Type", "application/json")
	if bearerToken != "" {
		req.Header.Set("Authorization", "Bearer "+bearerToken)
	}

	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil {
		return nil, err
	}

	return resp, nil
}

func RegisterUser(user User) {
	cmd := exec.Command("curl", "-X", "POST", "localhost:11111/users/register",
		"-H", "Content-Type: multipart/form-data",
		"-F", fmt.Sprintf(`avatar=@%v`, user.Avatar),
		"-F", fmt.Sprintf("email=%v", user.Email),
		"-F", fmt.Sprintf("password=%v", user.Password),
		"-F", fmt.Sprintf("firstname=%v", user.FirstName),
		"-F", fmt.Sprintf("lastname=%v", user.LastName),
		"-F", fmt.Sprintf("dob=%v", user.DateOfBirth),
		"-F", fmt.Sprintf("nickname=%v", user.Nickname),
		"-F", fmt.Sprintf("bio=%v", user.Bio))

	// Execute the command
	_, err := cmd.CombinedOutput()
	if err != nil {
		fmt.Printf("❌Error %v [%v]\n", err, user.Email)
	} else {
		fmt.Printf("%v ✅\n", user.Email)
	}
}

func CreatePost(post Post, token string) {
	cmd := exec.Command("curl", "-X", "POST", "localhost:11111/posts/create",
		"-H", "Content-Type: multipart/form-data",
		"-H", fmt.Sprintf("Authorization: Bearer %v", token),
		"-F", fmt.Sprintf(`image=@%v`, post.ImageURL),
		"-F", fmt.Sprintf("content=%v", post.Content),
		"-F", fmt.Sprintf("status=%v", post.Status))

	// Execute the command
	_, err := cmd.CombinedOutput()
	if err != nil {
		fmt.Printf("❌Error %v\n", err)
	} else {
		fmt.Println("Post ✅")
	}
}

func CreateGroup(group Group, token string) {
	cmd := exec.Command("curl", "-X", "POST", "localhost:11111/posts/create",
		"-H", "Content-Type: multipart/form-data",
		"-H", fmt.Sprintf("Authorization: Bearer %v", token),
		"-F", fmt.Sprintf(`image=@%v`, group.ImageCouverture),
		"-F", fmt.Sprintf("description=%v", group.Description),
		"-F", fmt.Sprintf("admin_id=%v", group.AdminID),
		"-F", fmt.Sprintf("title=%v", group.Title))

	// Execute the command
	_, err := cmd.CombinedOutput()
	if err != nil {
		fmt.Printf("❌Error %v\n", err)
	} else {
		fmt.Println("Post ✅")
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
