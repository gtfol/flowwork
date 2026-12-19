CREATE TABLE IF NOT EXISTS waitlist (
  email TEXT PRIMARY KEY,
  first_name TEXT,
  group_name TEXT,
  source TEXT NOT NULL,
  subscribed INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);
