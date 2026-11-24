-- 1. Admin users
CREATE TABLE users (
    id            SERIAL PRIMARY KEY,
    username      VARCHAR(50)  UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at    TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- 2. Departments
CREATE TABLE departments (
    id          SERIAL PRIMARY KEY,
    name        VARCHAR(150) UNIQUE NOT NULL,
    description TEXT,
    created_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- 3. Announcements (linked to departments and users)
CREATE TABLE announcements (
    id            SERIAL PRIMARY KEY,
    title         VARCHAR(200) NOT NULL,
    content       TEXT         NOT NULL,
    department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
    created_by    INTEGER REFERENCES users(id)       ON DELETE SET NULL,
    created_at    TIMESTAMP    NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- 4. Indexes (make searches faster)
CREATE INDEX idx_announcements_department ON announcements(department_id);
CREATE INDEX idx_announcements_created_at ON announcements(created_at DESC);