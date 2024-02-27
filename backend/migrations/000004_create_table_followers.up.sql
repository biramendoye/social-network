CREATE TABLE IF NOT EXISTS followers(
    status TEXT CHECK (status IN ('pending', 'accepted', 'rejected')) DEFAULT 'pending',
    initiator_id INTEGER NOT NULL,
    target_id INTEGER NOT NULL,
    PRIMARY KEY(initiator_id, target_id),
    FOREIGN KEY(initiator_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY(target_id) REFERENCES users(id) ON DELETE CASCADE
);