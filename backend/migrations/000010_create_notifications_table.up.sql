CREATE TABLE IF NOT EXISTS notifications (
notification_id INTEGER PRIMARY KEY
source_id INTEGER
FOREIGN KEY REFERENCES sources(sources_id)
target_id INTEGER
FOREIGN KEY REFERENCES targets(target_id)
got_at CURRENT_TIMESTAMP 
type VARCHAR
);