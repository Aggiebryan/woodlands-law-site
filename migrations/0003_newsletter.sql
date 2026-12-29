CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  email TEXT PRIMARY KEY,
  subscribed_at TEXT NOT NULL,
  unsubscribed_at TEXT
);
