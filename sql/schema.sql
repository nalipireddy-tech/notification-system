CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email TEXT,
    phone TEXT,
    push_token TEXT
);

CREATE TABLE items (
    id SERIAL PRIMARY KEY,
    name TEXT,
    stock INT
);

CREATE TABLE subscriptions (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    item_id INT REFERENCES items(id),
    channel TEXT,
    status TEXT DEFAULT 'PENDING'
);

CREATE TABLE notifications (
    id SERIAL PRIMARY KEY,
    user_id INT,
    item_id INT,
    channel TEXT,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
