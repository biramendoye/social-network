package session

import (
	"crypto/rand"
	"encoding/base64"
	"errors"
	"io"
	"net/http"
	"net/url"
	"sync"
	"time"
)

var (
	ErrInvalidSession = errors.New("invalid session")
)

func (s *Session) Isexpired() bool {
	return time.Now().Before(s.Timeout)
}

type Manager struct {
	CookieName   string
	Maxlifetime  int64
	lock         sync.RWMutex
	listSessions map[string]*Session
}

func NewManager(cookieName string, maxlifetime int64) *Manager {
	return &Manager{
		CookieName:   cookieName,
		Maxlifetime:  maxlifetime,
		listSessions: make(map[string]*Session),
	}
}

func (manager *Manager) generateSessionId() string {
	b := make([]byte, 32)
	if _, err := io.ReadFull(rand.Reader, b); err != nil {
		return ""
	}
	return base64.URLEncoding.EncodeToString(b)
}

// *-*-*-*-*-*-*-*-*-*- SESSIONS *-*-*-*-*-*-*-*-*-*-

func (manager *Manager) SessionStart(w http.ResponseWriter, r *http.Request, data any) (*Session, error) {
	manager.lock.Lock()
	defer manager.lock.Unlock()

	var (
		session *Session
		err     error
		sid     string
	)
	cookie, err := r.Cookie(manager.CookieName)
	if err != nil || cookie.Value == "" {
		sid := manager.generateSessionId()
		session, err = manager.Create(sid, data)
		if err != nil {
			return nil, err
		}
		cookie := http.Cookie{
			Name:     manager.CookieName,
			Value:    url.QueryEscape(sid),
			Path:     "/",
			HttpOnly: true,
			Secure:   true,
			MaxAge:   int(manager.Maxlifetime),
			SameSite: http.SameSiteLaxMode,
		}
		http.SetCookie(w, &cookie)
	} else {
		sid, err = url.QueryUnescape(cookie.Value)
		if err != nil {
			return nil, err
		}
		session, err = manager.Read(sid)
		if err != nil {
			return nil, err
		}
	}
	return session, nil
}

func (manager *Manager) SessionDestroy(w http.ResponseWriter, r *http.Request) {
	cookie, err := r.Cookie(manager.CookieName)
	if err != nil || cookie.Value == "" {
		return
	} else {
		manager.lock.Lock()
		defer manager.lock.Unlock()

		manager.Delete(cookie.Value)
		cookie := http.Cookie{
			Name:     manager.CookieName,
			Path:     "/",
			HttpOnly: true,
			Expires:  time.Now(),
			MaxAge:   -1,
		}
		http.SetCookie(w, &cookie)
	}
}

func (manager *Manager) SessionGC() {
	manager.lock.Lock()
	defer manager.lock.Unlock()

	for _, scs := range manager.listSessions {
		if scs.Isexpired() {
			manager.Delete(scs.ID)
		}
	}

	time.AfterFunc(time.Duration(manager.Maxlifetime), func() { manager.SessionGC() })
}

// *-*-*-*-*-*-*-*-*-*- STORAGE *-*-*-*-*-*-*-*-*-*-
func (mem *Manager) Create(sid string, data any) (*Session, error) {
	mem.lock.Lock()
	defer mem.lock.Unlock()

	newSession := &Session{
		ID:      sid,
		Timeout: time.Now(),
		Data:    data,
	}
	mem.listSessions[sid] = newSession
	return newSession, nil
}

func (mem *Manager) Read(sessionID string) (*Session, error) {
	mem.lock.Lock()
	defer mem.lock.Unlock()

	session, oK := mem.listSessions[sessionID]
	if !oK {
		return nil, ErrInvalidSession
	}

	if session.Isexpired() {
		return nil, ErrInvalidSession
	}

	return session, nil
}

func (mem *Manager) Delete(sessionID string) error {
	mem.lock.Lock()
	defer mem.lock.Unlock()

	delete(mem.listSessions, sessionID)

	return nil
}
