package main

import (
	"fmt"
	"os/exec"
	"time"
)

func main() {
	users := []User{
		{
			ID:          1,
			Email:       "bindoye@test.com",
			Password:    "testinG321",
			FirstName:   "Birame",
			LastName:    "NDOYE",
			DateOfBirth: "2000-12-01",
			Avatar:      "./cmd/cli/img/users/birame.jpg",
			Nickname:    "bindoye",
			Bio:         "🚀 Passionate about #TechInnovation. Helping businesses navigate the digital landscape. Let's transform ideas into reality. 🌐",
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
			Bio:         "🎨 Painter by day, dreamer by night. Exploring the canvas of life, one brushstroke at a time. #ArtLove",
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
			Bio:         "💪 Fitness enthusiast on a mission to inspire and motivate. Let's conquer the world, one step at a time. #FitnessJourney",
		},
		{
			ID:          4,
			Email:       "mongom@test.com",
			Password:    "testinG321",
			FirstName:   "Mouhamed",
			LastName:    "NGOM",
			DateOfBirth: "1979-11-14",
			Avatar:      "./cmd/cli/img/users/mongom.jpg",
			Nickname:    "mohngom",
			Bio:         "🌍 Globe-trotter and storyteller. Sharing my adventures and discoveries with the world. #TravelTales",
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
			Bio:         "🍽️ Foodie at heart, exploring new flavors and cultures. Let's eat our way around the world. #FoodieAdventures",
		},
		{
			ID:          6,
			Email:       "sdakodo@test.com",
			Password:    "testinG321",
			FirstName:   "Abel",
			LastName:    "SDAKODO",
			DateOfBirth: "1999-11-14",
			Avatar:      "./cmd/cli/img/users/sdakodo.jpg",
			Nickname:    "sdakodo",
			Bio:         "💡 Tech influencer, breaking down complex tech for the everyday person. Making tech accessible and exciting. #TechSavvy",
		},
	}

	for _, user := range users {
		RegisterUser(user)

		<-time.After(time.Second * 1 / 4)
	}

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
