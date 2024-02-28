CREATE TABLE IF NOT EXISTS  groups(
    group_id INTEGER PRIMARY KEY AUTOINCREMENT,
    group_name TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    description TEXT NOT NULL,
    creator int NOT NULL,
    FOREIGN KEY(creator) REFERENCES users(user_id)
);

CREATE TABLE IF NOT EXISTS group_memberships(
    membership_id INTEGER PRIMARY KEY AUTOINCREMENT,
    group_id INTEGER UNIQUE NOT NULL,
    member_id INTEGER UNIQUE NOT NULL,
    FOREIGN KEY (group_id) REFERENCES groups(group_id) ON DELETE CASCADE,
    FOREIGN KEY (member_id) REFERENCES users(id) ON DELETE CASCADE

);