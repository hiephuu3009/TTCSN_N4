-- =====================================================================
-- JobWeb V2 Upgrade Migration (Phase 15)
-- Bổ sung dob và gender cho bảng users (hỗ trợ mọi vai trò: Seeker, Employer, Admin)
-- =====================================================================

ALTER TABLE users
    ADD COLUMN dob DATE NULL AFTER phone,
    ADD COLUMN gender VARCHAR(20) NULL AFTER dob;

-- Backfill dữ liệu dob & gender từ seeker_profiles sang users
UPDATE users u
JOIN seeker_profiles sp ON sp.user_id = u.id
SET u.dob = sp.dob,
    u.gender = sp.gender
WHERE u.dob IS NULL AND u.gender IS NULL;
