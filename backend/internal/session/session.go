package session

import "time"

type Session struct {
	ID      string
	Timeout time.Time
	Data    any
}
