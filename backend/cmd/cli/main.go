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
			ID:          1,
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
			ID:          2,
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
			ID:          3,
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
			ID:          4,
			Email:       "mongom@test.com",
			Password:    "testinG321",
			FirstName:   "Mouhamed",
			LastName:    "NGOM",
			DateOfBirth: "1979-11-14",
			Avatar:      "./cmd/cli/img/users/mohngom.jpeg",
			Nickname:    "mohngom",
			Bio:         "",
		},
		{
			ID:          5,
			Email:       "ialimoud@test.com",
			Password:    "testinG321",
			FirstName:   "Alimoudine",
			LastName:    "IDRISSOU",
			DateOfBirth: "1990-07-28",
			Avatar:      "",
			Nickname:    "ialimoud",
			Bio:         "",
		},
		{
			ID:          6,
			Email:       "sdakodo@test.com",
			Password:    "testinG321",
			FirstName:   "Abel",
			LastName:    "SDAKODO",
			DateOfBirth: "1999-11-14",
			Avatar:      "./cmd/cli/img/users/sdakodo.jpeg",
			Nickname:    "sdakodo",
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
				Content: `🌴Senegal🌴 faces political turmoil with the postponement of the presidential election by President Macky Sall, sparking protests and clashes.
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
				Content: `The future of technology 🌍 is promising but fraught with challenges.
				As we navigate through the rapid changes and convergences,
				the emergence of game-changers like ChatGPT and the growth of the bioeconomy with CRISPR gene editing are transforming our w`,
				Status:   "public",
				ImageURL: "./cmd/cli/img/posts/chatgpt.jpg",
			},
			{
				Content: `The genocide in Namibia, known as the Herero and Namaqua Genocide, was a tragic event where approximately 50,000 to 65,000 Herero and 10,000 Nama people were massacred by German military forces between 1904 and 1907.
				This horrific act was committed in German South West Africa, now known as Namibia, during the early 20th century.`,
				Status:   "private",
				ImageURL: "",
			},
			{
				Content: `🦁 African entrepreneurs can leverage innovative real estate investment models to address the housing shortage,
				creating wealth by developing affordable properties and rental income opportunities.
				This approach not only meets a critical need but also opens up a lucrative market for retail and small-scale investors.`,
				Status:   "followers",
				ImageURL: "",
			},
		},
	}

	userFollowers := map[int][]int{
		1: {2},
		2: {3},
		3: {2, 1},
		6: {1, 2, 3},
		4: {1, 3},
	}

	groups := map[int]Group{
		1: {
			Title:           "Droit Au But OM",
			Description:     "Ce groupe réunit les supporters de l'Oluympique de Marseille. On craint dégun !",
			ImageCouverture: "./cmd/cli/img/groups/om.png",
		},
		4: {
			Title:           "IT Fellows",
			Description:     "A group for IT enthusiasts to share knowledge and discuss latest tech trends.",
			ImageCouverture: "./cmd/cli/img/groups/it.jpeg",
		},
		6: {
			Title:           "Panafricanism Tribune",
			Description:     "A forum for discussing the ideals and struggles of Pan-Africanism, inspired by the Fifth Pan-African Congress held in Manchester in 1945. This group aims to foster dialogue on the future of Africa, the importance of unity among African diaspora, and the fight against imperialism and neocolonialism.",
			ImageCouverture: "./cmd/cli/img/groups/pan.jpeg",
		},
	}

	for _, user := range users {
		RegisterUser(user)

		token := Authenticate(user.Email, user.Password)

		if posts, ok := userposts[user.ID]; ok {
			for _, post := range posts {
				CreatePost(post, token)
				<-time.After(time.Millisecond * 500)
			}
		}
		<-time.After(time.Second)
	}

	for _, user := range users {
		token := Authenticate(user.Email, user.Password)

		if ids, ok := userFollowers[user.ID]; ok {
			for _, i := range ids {
				Follow(i, token)
				<-time.After(time.Millisecond * 500)
			}
		}
		<-time.After(time.Second)
	}

	for _, user := range users {
		token := Authenticate(user.Email, user.Password)

		if group, ok := groups[user.ID]; ok {
			CreateGroup(group, token)
		}

		<-time.After(time.Second)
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
		"-F", fmt.Sprintf("email=%v", user.Email),
		"-F", fmt.Sprintf("password=%v", user.Password),
		"-F", fmt.Sprintf("firstname=%v", user.FirstName),
		"-F", fmt.Sprintf("lastname=%v", user.LastName),
		"-F", fmt.Sprintf("dob=%v", user.DateOfBirth),
		"-F", fmt.Sprintf("nickname=%v", user.Nickname),
		"-F", fmt.Sprintf("bio=%v", user.Bio))

	if user.Avatar != "" {
		cmd.Args = append(cmd.Args, "-F", fmt.Sprintf(`avatar=@%v`, user.Avatar))
	}

	// Execute the command
	output, err := cmd.CombinedOutput()
	if err != nil {
		fmt.Printf("Register Error %v [%v] => %v\n", err, user.Email, string(output))
	} else {
		fmt.Printf("✅ %v \n", user.Email)
	}
}

func CreatePost(post Post, token string) {
	cmd := exec.Command("curl", "-X", "POST", "localhost:11111/posts/create",
		"-H", "Content-Type: multipart/form-data",
		"-H", fmt.Sprintf("Authorization: Bearer %v", token),
		"-F", fmt.Sprintf("content=%v", post.Content),
		"-F", fmt.Sprintf("status=%v", post.Status))

	if post.ImageURL != "" {
		cmd.Args = append(cmd.Args, "-F", fmt.Sprintf(`image=@%v`, post.ImageURL))
	}

	// Execute the command
	output, err := cmd.CombinedOutput()
	if err != nil {
		fmt.Printf("❌Post Error %v =>  %v\n", err, string(output))
	} else {
		fmt.Println("Post ✅")
	}
}

func CreateGroup(group Group, token string) {
	cmd := exec.Command("curl", "-X", "POST", "localhost:11111/groups/create",
		"-H", "Content-Type: multipart/form-data",
		"-H", fmt.Sprintf("Authorization: Bearer %v", token),
		"-F", fmt.Sprintf(`image=@%v`, group.ImageCouverture),
		"-F", fmt.Sprintf("description=%v", group.Description),
		"-F", fmt.Sprintf("title=%v", group.Title))

	// Execute the command
	output, err := cmd.CombinedOutput()
	if err != nil {
		fmt.Printf("GROup Error %v =>  %v\n", err, string(output))
	} else {
		fmt.Println("Group ✅")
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

func Follow(followerID int, token string) {
	cmd := exec.Command("curl", "-X", "POST", "localhost:11111/followers/follow",
		"-H", "Content-Type: application/json",
		"-H", fmt.Sprintf("Authorization: Bearer %v", token),
		"-d", fmt.Sprintf(`{"follower":%v,"status":"public"}`, followerID))

	// Execute the command
	output, err := cmd.CombinedOutput()
	if err != nil {
		fmt.Printf("❌ Follow Error %v=>  %v\n", err, string(output))
	} else {
		fmt.Println("Follow ✅")
	}
}
