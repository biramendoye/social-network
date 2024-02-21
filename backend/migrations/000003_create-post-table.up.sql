CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    image_name TEXT,
    content TEXT NOT NULL,
    status TEXT CHECK (profile_status IN ('public','private', 'followers')) DEFAULT 'public',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    author INTEGER NOT NULL,
    FOREIGN KEY (author) REFERENCES users(id)
);