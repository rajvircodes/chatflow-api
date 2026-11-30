CREATE table users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid();

    username VARCHAR(30) NOT NULL UNIQUE,
    
    email VARCHAR(255) NOT NULL UNIQUE,

    password_hash VARCHAR(255) NOT NULL,

    avatar_url TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);