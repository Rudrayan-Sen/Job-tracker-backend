-- Run this once against your Postgres database to create the tables.
-- Two tables, one relationship: a user has many applications.

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Postgres doesn't have a built-in "enum" the way some DBs do without
-- explicitly creating a TYPE first. This restricts status to fixed values
-- at the database level, not just in your app code.
CREATE TYPE application_status AS ENUM (
    'applied',
    'oa',
    'interview',
    'offer',
    'rejected'
);

CREATE TABLE IF NOT EXISTS applications (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    company_name VARCHAR(255) NOT NULL,
    role_title VARCHAR(255) NOT NULL,
    status application_status DEFAULT 'applied',
    date_applied DATE NOT NULL,
    job_link TEXT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- ON DELETE CASCADE means: if a user is deleted, all their applications
-- get deleted automatically too. This is a real design decision you should
-- be able to explain: it keeps the DB from having "orphaned" rows that
-- point to a user_id that no longer exists.

-- Index on user_id because almost every query will be
-- "get all applications WHERE user_id = X" — this speeds that up.
CREATE INDEX IF NOT EXISTS idx_applications_user_id ON applications(user_id);
