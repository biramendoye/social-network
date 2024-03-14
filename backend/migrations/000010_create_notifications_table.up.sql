CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    body TEXT NOT NULL,
    type TEXT NOT NULL,
    read INTEGER CHECK (read IN (0,1)) DEFAULT 0,  -- 0. means unread, 1 read
    user_id INTEGER NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
);