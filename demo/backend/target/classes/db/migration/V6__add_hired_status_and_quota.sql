-- =====================================================================
-- JobWeb V6: Trạng thái ứng tuyển HIRED (Đã tuyển) & Theo dõi chỉ tiêu tuyển dụng
-- =====================================================================

-- 1. Thêm cột hired_count vào bảng jobs (bảo toàn chk_jobs_quantity CHECK (quantity > 0))
ALTER TABLE jobs
    ADD COLUMN hired_count INT NOT NULL DEFAULT 0 AFTER quantity,
    ADD CONSTRAINT chk_jobs_hired_count CHECK (hired_count >= 0);

-- 2. Mở rộng ràng buộc trạng thái bảng applications bổ sung 'HIRED'
ALTER TABLE applications
    DROP CHECK chk_applications_status;

ALTER TABLE applications
    ADD CONSTRAINT chk_applications_status CHECK (
        status IN ('SUBMITTED', 'REVIEWING', 'ACCEPTED', 'INTERVIEW', 'HIRED', 'REJECTED', 'WITHDRAWN')
    );
