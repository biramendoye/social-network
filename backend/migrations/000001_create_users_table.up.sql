CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    firstname TEXT NOT NULL,
    lastname TEXT NOT NULL,
    date_of_birth DATETIME NOT NULL,
    avatar TEXT,
    nickname TEXT NOT NULL UNIQUE,
    bio TEXT,
    profile_status TEXT CHECK (profile_status IN ('public','private')) DEFAULT 'public',
    isonline INTEGER CHECK (isonline IN (0,1)) DEFAULT 0,  --0. means offline, 1 online
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
