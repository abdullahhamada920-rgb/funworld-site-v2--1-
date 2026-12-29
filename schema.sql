CREATE TABLE IF NOT EXISTS children(
 id TEXT PRIMARY KEY, username TEXT UNIQUE, password TEXT,
 child_name TEXT, age REAL, parent_name TEXT, parent_phone TEXT, photo TEXT,
 created_at TEXT DEFAULT (datetime('now','+2 hours')));
CREATE TABLE IF NOT EXISTS attendance(
 id INTEGER PRIMARY KEY AUTOINCREMENT, child_id TEXT, day TEXT,
 at TEXT DEFAULT (datetime('now','+2 hours')), UNIQUE(child_id,day));
CREATE TABLE IF NOT EXISTS settings(k TEXT PRIMARY KEY, v TEXT);
