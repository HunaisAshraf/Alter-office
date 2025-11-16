-- Up Migration
CREATE TABLE apps (
    id SERIAL PRIMARY KEY,
    domain TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL
);

CREATE TABLE api_keys (
    id SERIAL PRIMARY KEY,
    app_id INTEGER NOT NULL,
    api_key TEXT UNIQUE NOT NULL,
    is_active BOOLEAN NOT NULL,
    created_at TIMESTAMP NOT NULL,
    FOREIGN KEY (app_id) REFERENCES apps(id) ON DELETE CASCADE
);

CREATE TABLE events (
    id SERIAL PRIMARY KEY,
    app_id INTEGER NOT NULL,
    user_id TEXT,
    event TEXT NOT NULL,
    url TEXT,
    device TEXT,
    ip_address TEXT,
    meta_data JSONB,
    created_at TIMESTAMP,
    FOREIGN KEY (app_id) REFERENCES apps(id) ON DELETE CASCADE
);

-- Down Migration
DROP TABLE IF EXISTS events;
DROP TABLE IF EXISTS api_keys;
DROP TABLE IF EXISTS apps;