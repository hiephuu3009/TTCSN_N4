-- =====================================================================
-- JobWeb 3NF Database Schema (MySQL 8.0, utf8mb4_unicode_ci)
-- 11 Tables + Foreign Keys + Unique Constraints + Full-Text & Composite Indexes
-- =====================================================================

-- 1. users
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(120) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    password_hash VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    failed_attempts INT NOT NULL DEFAULT 0,
    lock_until DATETIME NULL,
    deleted_at DATETIME NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT uq_users_username UNIQUE (username),
    CONSTRAINT uq_users_email UNIQUE (email),
    CONSTRAINT uq_users_phone UNIQUE (phone),
    CONSTRAINT chk_users_role CHECK (role IN ('SEEKER', 'EMPLOYER', 'ADMIN')),
    CONSTRAINT chk_users_status CHECK (status IN ('ACTIVE', 'LOCKED'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_users_role_status ON users (role, status, deleted_at);

-- 2. categories
CREATE TABLE categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    type VARCHAR(30) NOT NULL,
    name VARCHAR(120) NOT NULL,
    slug VARCHAR(140) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_categories_slug UNIQUE (slug),
    CONSTRAINT chk_categories_type CHECK (type IN ('INDUSTRY', 'LOCATION', 'WORK_TYPE', 'LEVEL'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_categories_type_active ON categories (type, is_active);

-- 3. seeker_profiles
CREATE TABLE seeker_profiles (
    user_id BIGINT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    dob DATE NULL,
    gender VARCHAR(20) NULL,
    address VARCHAR(255) NULL,
    avatar_url VARCHAR(500) NULL,
    education_summary TEXT NULL,
    experience_summary TEXT NULL,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_seeker_profiles_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. employer_profiles
CREATE TABLE employer_profiles (
    user_id BIGINT PRIMARY KEY,
    company_name VARCHAR(200) NOT NULL,
    tax_code VARCHAR(20) NOT NULL,
    representative VARCHAR(120) NULL,
    industry_id BIGINT NULL,
    company_size VARCHAR(60) NULL,
    contact_email VARCHAR(120) NULL,
    contact_phone VARCHAR(15) NULL,
    address VARCHAR(255) NULL,
    website VARCHAR(255) NULL,
    logo_url VARCHAR(500) NULL,
    description TEXT NULL,
    verification_status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT uq_employer_profiles_tax_code UNIQUE (tax_code),
    CONSTRAINT chk_employer_verification CHECK (verification_status IN ('PENDING', 'VERIFIED', 'REJECTED')),
    CONSTRAINT fk_employer_profiles_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT fk_employer_profiles_industry FOREIGN KEY (industry_id) REFERENCES categories (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_employer_verification ON employer_profiles (verification_status);

-- 5. cvs
CREATE TABLE cvs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    seeker_id BIGINT NOT NULL,
    title VARCHAR(180) NOT NULL,
    cv_type VARCHAR(20) NOT NULL,
    template_code VARCHAR(10) NOT NULL DEFAULT 't0',
    content_json JSON NULL,
    file_url VARCHAR(500) NULL,
    file_name VARCHAR(255) NULL,
    is_default BOOLEAN NOT NULL DEFAULT FALSE,
    is_public BOOLEAN NOT NULL DEFAULT FALSE,
    deleted_at DATETIME NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT chk_cvs_type CHECK (cv_type IN ('ONLINE', 'UPLOAD')),
    CONSTRAINT chk_cvs_template CHECK (template_code IN ('t0', 't1', 't2', 't3')),
    CONSTRAINT fk_cvs_seeker FOREIGN KEY (seeker_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_cvs_seeker_active ON cvs (seeker_id, deleted_at, is_default);
CREATE INDEX idx_cvs_public ON cvs (is_public, deleted_at);

-- 6. jobs
CREATE TABLE jobs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    employer_id BIGINT NOT NULL,
    industry_id BIGINT NULL,
    title VARCHAR(200) NOT NULL,
    location VARCHAR(120) NOT NULL,
    work_type VARCHAR(60) NOT NULL,
    level VARCHAR(60) NOT NULL,
    experience_req VARCHAR(60) NULL,
    quantity INT NOT NULL DEFAULT 1,
    salary_min DECIMAL(15, 2) NOT NULL,
    salary_max DECIMAL(15, 2) NOT NULL,
    description TEXT NOT NULL,
    requirements TEXT NOT NULL,
    benefits TEXT NULL,
    deadline DATE NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'DRAFT',
    moderation_reason VARCHAR(500) NULL,
    view_count BIGINT NOT NULL DEFAULT 0,
    deleted_at DATETIME NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT chk_jobs_status CHECK (status IN ('DRAFT', 'PENDING', 'APPROVED', 'REJECTED', 'HIDDEN', 'CLOSED')),
    CONSTRAINT chk_jobs_quantity CHECK (quantity > 0),
    CONSTRAINT chk_jobs_salary CHECK (salary_min > 0 AND salary_max >= salary_min),
    CONSTRAINT fk_jobs_employer FOREIGN KEY (employer_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT fk_jobs_industry FOREIGN KEY (industry_id) REFERENCES categories (id) ON DELETE SET NULL,
    INDEX idx_jobs_search (status, deadline, location, industry_id),
    INDEX idx_jobs_employer (employer_id, deleted_at),
    FULLTEXT INDEX idx_jobs_fulltext (title, description, requirements)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. saved_jobs
CREATE TABLE saved_jobs (
    seeker_id BIGINT NOT NULL,
    job_id BIGINT NOT NULL,
    saved_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (seeker_id, job_id),
    CONSTRAINT fk_saved_jobs_seeker FOREIGN KEY (seeker_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT fk_saved_jobs_job FOREIGN KEY (job_id) REFERENCES jobs (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. applications
CREATE TABLE applications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    job_id BIGINT NOT NULL,
    seeker_id BIGINT NOT NULL,
    cv_id BIGINT NULL,
    cv_snapshot_json JSON NOT NULL,
    cover_letter TEXT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'SUBMITTED',
    employer_feedback TEXT NULL,
    interview_time DATETIME NULL,
    interview_location VARCHAR(255) NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT chk_applications_status CHECK (status IN ('SUBMITTED', 'REVIEWING', 'ACCEPTED', 'INTERVIEW', 'REJECTED', 'WITHDRAWN')),
    CONSTRAINT fk_applications_job FOREIGN KEY (job_id) REFERENCES jobs (id) ON DELETE CASCADE,
    CONSTRAINT fk_applications_seeker FOREIGN KEY (seeker_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT fk_applications_cv FOREIGN KEY (cv_id) REFERENCES cvs (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_applications_job_status ON applications (job_id, status);
CREATE INDEX idx_applications_seeker_status ON applications (seeker_id, status);

-- 9. application_histories
CREATE TABLE application_histories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    application_id BIGINT NOT NULL,
    actor_id BIGINT NULL,
    from_status VARCHAR(20) NULL,
    to_status VARCHAR(20) NOT NULL,
    note TEXT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_app_histories_application FOREIGN KEY (application_id) REFERENCES applications (id) ON DELETE CASCADE,
    CONSTRAINT fk_app_histories_actor FOREIGN KEY (actor_id) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_app_histories_app ON application_histories (application_id, created_at);

-- 10. notifications
CREATE TABLE notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    type VARCHAR(50) NOT NULL,
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    reference_url VARCHAR(500) NULL,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_notifications_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_notifications_user_read ON notifications (user_id, is_read, created_at);

-- 11. audit_logs
CREATE TABLE audit_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    actor_id BIGINT NULL,
    action VARCHAR(80) NOT NULL,
    target_type VARCHAR(60) NOT NULL,
    target_id BIGINT NULL,
    reason TEXT NULL,
    ip_address VARCHAR(64) NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_audit_logs_actor FOREIGN KEY (actor_id) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_audit_logs_created ON audit_logs (created_at);
CREATE INDEX idx_audit_logs_target ON audit_logs (target_type, target_id);
