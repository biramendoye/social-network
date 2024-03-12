package main

type User struct {
	ID          int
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
