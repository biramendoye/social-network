CREATE TABLE notifications (
    notification_id INT PRIMARY KEY,
    user_id INT,
    type VARCHAR(50),
    source_id INT,
    target_id INT,
    got_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (source_id) REFERENCES sources(source_id)
    );