-- =====================================================================
-- JobWeb Seed Data (V2)
-- Categories, 3 Demo Accounts (password: 123456), 6 Jobs (all statuses), 1 CV, 1 Application
-- =====================================================================

-- 1. Categories (INDUSTRY, LOCATION, WORK_TYPE, LEVEL)
INSERT INTO categories (id, type, name, slug, is_active) VALUES
    (1,  'INDUSTRY',  'Công nghệ thông tin',  'cong-nghe-thong-tin', TRUE),
    (2,  'INDUSTRY',  'Tài chính - Ngân hàng','tai-chinh-ngan-hang', TRUE),
    (3,  'INDUSTRY',  'Thiết kế & Sản phẩm',  'thiet-ke-san-pham',   TRUE),
    (4,  'INDUSTRY',  'Marketing & Truyền thông', 'marketing-truyen-thong', TRUE),
    (5,  'LOCATION',  'Hà Nội',               'ha-noi',              TRUE),
    (6,  'LOCATION',  'TP. Hồ Chí Minh',      'tp-ho-chi-minh',      TRUE),
    (7,  'LOCATION',  'Đà Nẵng',              'da-nang',             TRUE),
    (8,  'LOCATION',  'Làm việc từ xa',       'remote',              TRUE),
    (9,  'WORK_TYPE', 'Toàn thời gian',       'toan-thoi-gian',      TRUE),
    (10, 'WORK_TYPE', 'Bán thời gian',        'ban-thoi-gian',       TRUE),
    (11, 'WORK_TYPE', 'Hybrid',               'hybrid',              TRUE),
    (12, 'WORK_TYPE', 'Thực tập',             'thuc-tap',            TRUE),
    (13, 'LEVEL',     'Thực tập sinh',        'intern',              TRUE),
    (14, 'LEVEL',     'Nhân viên (Junior)',   'junior',              TRUE),
    (15, 'LEVEL',     'Chuyên viên (Middle)', 'middle',              TRUE),
    (16, 'LEVEL',     'Trưởng nhóm (Senior)', 'senior',              TRUE);

-- 2. Demo Accounts (BCrypt strength 12 hash for "123456")
INSERT INTO users (id, username, email, phone, password_hash, role, status, failed_attempts) VALUES
    (1, 'admin',  'admin@demo.vn', '0900000001', '$2a$12$RXHhqbJ0vHRNk3.8LUy3oe/SBvqZP4mZeutUQ2AbbUSuPDf8CnCSK', 'ADMIN',    'ACTIVE', 0),
    (2, 'ntdemo', 'nt@demo.vn',    '0900000002', '$2a$12$RXHhqbJ0vHRNk3.8LUy3oe/SBvqZP4mZeutUQ2AbbUSuPDf8CnCSK', 'EMPLOYER', 'ACTIVE', 0),
    (3, 'uvdemo', 'uv@demo.vn',    '0900000003', '$2a$12$RXHhqbJ0vHRNk3.8LUy3oe/SBvqZP4mZeutUQ2AbbUSuPDf8CnCSK', 'SEEKER',   'ACTIVE', 0);

-- 3. Profiles
INSERT INTO seeker_profiles (user_id, full_name, dob, gender, address, education_summary, experience_summary) VALUES
    (3, 'Nguyễn Minh Anh', '2000-05-15', 'Nữ', 'Cầu Giấy, Hà Nội',
     'Cử nhân Kỹ thuật Phần mềm - Đại học Bách khoa Hà Nội',
     '2 năm kinh nghiệm phát triển ứng dụng Web Java Spring Boot & JavaScript ES6.');

INSERT INTO employer_profiles (
    user_id, company_name, tax_code, representative, industry_id, company_size,
    contact_email, contact_phone, address, website, description, verification_status
) VALUES (
    2, 'Công ty Cổ phần Công nghệ TechCorp Việt Nam', '0109876543', 'Trần Quốc Bảo', 1, '100-500 nhân sự',
    'hr@techcorp.demo.vn', '02439998888', 'Tầng 12, Tòa nhà Keangnam, Nam Từ Liêm, Hà Nội',
    'https://techcorp.demo.vn',
    'Doanh nghiệp phát triển nền tảng SaaS và chuyển đổi số hàng đầu cho khối doanh nghiệp vừa và lớn.',
    'VERIFIED'
);

-- 4. 6 Sample Jobs covering all 6 statuses (APPROVED, PENDING, DRAFT, REJECTED, HIDDEN, CLOSED)
INSERT INTO jobs (
    id, employer_id, industry_id, title, location, work_type, level, experience_req,
    quantity, salary_min, salary_max, description, requirements, benefits, deadline,
    status, moderation_reason, view_count
) VALUES
    (1, 2, 1, 'Senior Java Spring Boot Engineer', 'Hà Nội', 'Toàn thời gian', 'Trưởng nhóm (Senior)', '3-5 năm',
     2, 30000000.00, 45000000.00,
     'Thiết kế và phát triển hệ thống microservices với Java 21, Spring Boot 3, MySQL 8 và Redis.',
     'Thành thạo Java 21, Spring Boot, JPA/Hibernate, SQL tuning và thiết kế RESTful API chuẩn bảo mật.',
     'Thưởng tháng 13, bảo hiểm sức khỏe cao cấp, hỗ trợ thiết bị MacBook Pro, làm việc hybrid.',
     '2027-06-30', 'APPROVED', NULL, 128),

    (2, 2, 1, 'Frontend Engineer (Vanilla JS / Vite)', 'TP. Hồ Chí Minh', 'Hybrid', 'Chuyên viên (Middle)', '2-3 năm',
     3, 22000000.00, 35000000.00,
     'Xây dựng giao diện web chuẩn Design System, tối ưu hiệu năng tải trang và trải nghiệm responsive.',
     'Nắm vững HTML5, CSS3, JavaScript ES6+, Vite và tối ưu Core Web Vitals.',
     'Lương cạnh tranh, phụ cấp ăn trưa, 15 ngày phép năm, du lịch công ty hàng năm.',
     '2027-05-31', 'HIDDEN', 'Tạm ẩn theo yêu cầu cập nhật mức lương từ bộ phận kiểm duyệt.', 86),

    (3, 2, 3, 'Product Designer (Design Systems)', 'Đà Nẵng', 'Toàn thời gian', 'Chuyên viên (Middle)', '2 năm',
     1, 20000000.00, 30000000.00,
     'Phát triển và duy trì hệ thống Design Tokens, component library và trải nghiệm người dùng B2B.',
     'Có portfolio sản phẩm web SaaS thực tế, thành thạo Figma và hiểu nguyên lý WCAG.',
     'Môi trường sáng tạo, ngân sách đào tạo 10 triệu/năm.',
     '2027-07-15', 'PENDING', NULL, 0),

    (4, 2, 1, 'Thực tập sinh Backend Java', 'Hà Nội', 'Thực tập', 'Thực tập sinh', 'Chưa yêu cầu',
     4, 6000000.00, 9000000.00,
     'Tham gia phát triển các module API thực tế dưới sự hướng dẫn trực tiếp của Tech Lead.',
     'Sinh viên năm 3/4 chuyên ngành CNTT, có nền tảng OOP, SQL cơ bản và Git.',
     'Trợ cấp thực tập, cơ hội trở thành nhân viên chính thức sau 3 tháng.',
     '2027-08-01', 'DRAFT', NULL, 0),

    (5, 2, 4, 'Chuyên viên Performance Marketing', 'TP. Hồ Chí Minh', 'Toàn thời gian', 'Nhân viên (Junior)', '1-2 năm',
     1, 14000000.00, 20000000.00,
     'Triển khai và tối ưu chiến dịch quảng cáo tìm kiếm và chuyển đổi cho khách hàng doanh nghiệp.',
     'Có kinh nghiệm chạy Google Ads, Meta Ads và đọc hiểu Google Analytics 4.',
     'Thưởng KPI theo quý, môi trường năng động.',
     '2027-04-30', 'REJECTED', 'Mô tả yêu cầu công việc chưa rõ KPI cụ thể, vui lòng bổ sung và gửi duyệt lại.', 0),

    (6, 2, 2, 'QA Automation Engineer', 'Hà Nội', 'Toàn thời gian', 'Chuyên viên (Middle)', '2 năm',
     1, 18000000.00, 28000000.00,
     'Xây dựng bộ kiểm thử tự động API và E2E cho nền tảng tuyển dụng.',
     'Kinh nghiệm với Playwright hoặc Selenium, kiểm thử REST API và CI/CD.',
     'Đầy đủ BHXH, khám sức khỏe định kỳ.',
     '2026-11-30', 'CLOSED', NULL, 42);

-- 5. 1 Sample Online CV
INSERT INTO cvs (id, seeker_id, title, cv_type, template_code, content_json, is_default, is_public) VALUES (
    1, 3, 'CV Java & Frontend Developer - Nguyễn Minh Anh', 'ONLINE', 't0',
    JSON_OBJECT(
        'fullName', 'Nguyễn Minh Anh',
        'email', 'uv@demo.vn',
        'phone', '0900000003',
        'objective', 'Phát triển thành kỹ sư Full-Stack chuyên sâu về Java Spring Boot và kiến trúc Web hiện đại.',
        'education', JSON_ARRAY(
            JSON_OBJECT('school', 'Đại học Bách khoa Hà Nội', 'major', 'Kỹ thuật Phần mềm', 'period', '2018 - 2022')
        ),
        'experience', JSON_ARRAY(
            JSON_OBJECT('company', 'SoftLink JSC', 'role', 'Junior Full-Stack Developer', 'period', '2022 - 2024', 'summary', 'Phát triển REST API Spring Boot và giao diện SPA.')
        ),
        'skills', JSON_ARRAY(
            JSON_OBJECT('name', 'Java / Spring Boot', 'level', 85),
            JSON_OBJECT('name', 'JavaScript ES6 / CSS3', 'level', 80),
            JSON_OBJECT('name', 'MySQL / Flyway', 'level', 75)
        )
    ),
    TRUE, TRUE
);

-- 6. 1 Sample Application + History + Welcome Notification
INSERT INTO applications (id, job_id, seeker_id, cv_id, cv_snapshot_json, cover_letter, status) VALUES (
    1, 1, 3, 1,
    JSON_OBJECT(
        'cvId', 1,
        'title', 'CV Java & Frontend Developer - Nguyễn Minh Anh',
        'cvType', 'ONLINE',
        'templateCode', 't0',
        'fullName', 'Nguyễn Minh Anh',
        'email', 'uv@demo.vn',
        'phone', '0900000003'
    ),
    'Kính gửi Bộ phận Tuyển dụng TechCorp, tôi rất quan tâm tới vị trí Senior Java Spring Boot Engineer và mong muốn được trao đổi thêm trong buổi phỏng vấn.',
    'SUBMITTED'
);

INSERT INTO application_histories (application_id, actor_id, from_status, to_status, note) VALUES
    (1, 3, NULL, 'SUBMITTED', 'Ứng viên nộp hồ sơ ứng tuyển.');

INSERT INTO notifications (user_id, type, title, content, reference_url, is_read) VALUES
    (2, 'APPLICATION_NEW', 'Có hồ sơ ứng tuyển mới', 'Ứng viên Nguyễn Minh Anh vừa nộp hồ sơ cho vị trí Senior Java Spring Boot Engineer.', '#/employer/candidates', FALSE),
    (3, 'SYSTEM_WELCOME', 'Chào mừng đến với JobWeb', 'Hồ sơ ứng viên của bạn đã sẵn sàng. Hãy cập nhật CV để tăng cơ hội tiếp cận nhà tuyển dụng.', '#/seeker/cvs', FALSE);
