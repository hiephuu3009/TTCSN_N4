-- JobWeb / Nhóm 4 / MySQL 8. Chọn CSDL jobweb. Chạy từng khối Q01–Q14.
-- Chỉ đọc. Dữ liệu thay đổi sau mỗi lượt demo. Mốc ngày theo máy chủ CSDL.

-- Q01. Kiểm kê bảng ứng dụng và bảng theo dõi phiên bản.
SELECT IF(table_name='flyway_schema_history','Flyway','JobWeb') AS nhom,
       COUNT(*) AS so_bang, GROUP_CONCAT(table_name ORDER BY table_name) AS danh_sach
FROM information_schema.tables
WHERE table_schema=DATABASE() AND table_type='BASE TABLE'
GROUP BY nhom;

-- Q02. Những migration nào đã được áp dụng?
SELECT version, description, success FROM flyway_schema_history ORDER BY installed_rank;

-- Q03. Thống kê tài khoản chưa xóa theo vai trò, kể cả tài khoản khóa.
SELECT role, COUNT(*) AS so_tai_khoan
FROM users WHERE deleted_at IS NULL GROUP BY role;

-- Q04. Chọn tin của ntdemo để uvdemo nộp, kiểm tra lại ngay trước demo.
SELECT j.id, j.title, j.deadline, j.quantity-j.hired_count AS con_tuyen
FROM jobs j JOIN users e ON e.id=j.employer_id
JOIN users s ON s.username='uvdemo' AND s.role='SEEKER'
WHERE e.username='ntdemo' AND e.status='ACTIVE' AND e.deleted_at IS NULL
  AND s.status='ACTIVE' AND s.deleted_at IS NULL
  AND j.status='APPROVED' AND j.deleted_at IS NULL
  AND (j.deadline IS NULL OR j.deadline>=CURDATE()) AND j.hired_count<j.quantity
  AND NOT EXISTS (SELECT 1 FROM applications a WHERE a.job_id=j.id
                  AND a.seeker_id=s.id AND a.status<>'WITHDRAWN')
ORDER BY j.id LIMIT 5;

-- Q05. Đếm lượt nộp mỗi tin, giữ cả tin chưa có đơn. Đối chiếu số ứng viên riêng biệt.
SELECT j.id,j.title,COUNT(a.id) AS luot_nop,COUNT(DISTINCT a.seeker_id) AS so_nguoi
FROM jobs j LEFT JOIN applications a ON a.job_id=j.id
WHERE j.deleted_at IS NULL GROUP BY j.id,j.title
ORDER BY luot_nop DESC,j.id LIMIT 8;

-- Q06. Tin nhận từ hai lượt nộp trở lên, gồm cả lượt đã rút.
SELECT job_id, COUNT(*) AS luot FROM applications
GROUP BY job_id HAVING COUNT(*)>=2 ORDER BY luot DESC,job_id;

-- Q07. Các CV mặc định trùng nhau ở cùng ứng viên. Kỳ vọng không có dòng.
SELECT seeker_id, COUNT(*) AS so_mac_dinh FROM cvs
WHERE is_default=1 AND deleted_at IS NULL
GROUP BY seeker_id HAVING COUNT(*)>1;

-- Q08. Phát hiện nhiều đơn chưa rút cho cùng cặp người và tin.
SELECT seeker_id,job_id,COUNT(*) AS so_don FROM applications
WHERE status<>'WITHDRAWN' GROUP BY seeker_id,job_id HAVING COUNT(*)>1;

-- Q09. Lịch sử đơn mới nhất của uvdemo. Không xuất CV hay thông tin liên lạc.
SELECT h.application_id,h.from_status,h.to_status,h.created_at
FROM application_histories h
WHERE h.application_id=(SELECT MAX(a.id) FROM applications a
  JOIN users u ON u.id=a.seeker_id WHERE u.username='uvdemo')
ORDER BY h.created_at,h.id;

-- Q10. Đối chiếu số đã tuyển. Điều kiện HIRED ở ON giữ các tin có 0 người được tuyển.
SELECT j.id,j.quantity,j.hired_count,COUNT(a.id) AS thuc_te
FROM jobs j LEFT JOIN applications a ON a.job_id=j.id AND a.status='HIRED'
GROUP BY j.id,j.quantity,j.hired_count
HAVING j.hired_count<>COUNT(a.id) OR j.hired_count>j.quantity;

-- Q11. So sánh với kỳ Tất cả của API, tính theo ngày tạo và trạng thái hiện tại.
SELECT COUNT(*) AS tong,
       COALESCE(SUM(status IN ('ACCEPTED','HIRED')),0) AS da_tiep_nhan,
       COALESCE(SUM(status='INTERVIEW'),0) AS phong_van,
       COALESCE(ROUND(100.0*SUM(status IN ('ACCEPTED','HIRED','INTERVIEW'))
                     /NULLIF(COUNT(*),0),1),0) AS ty_le_tiep_nhan,
       COALESCE(ROUND(100.0*SUM(status='INTERVIEW')/NULLIF(COUNT(*),0),1),0) AS ty_le_pv
FROM applications
WHERE created_at>='2020-01-01' AND created_at<CURDATE()+INTERVAL 1 DAY;

-- Q12. Lịch liên tục, kể cả ngày 0 đơn. Sửa cả hai mốc để đổi kỳ ngắn.
WITH RECURSIVE lich AS (
  SELECT DATE('2026-12-02') AS ngay
  UNION ALL SELECT ngay+INTERVAL 1 DAY FROM lich WHERE ngay<'2026-12-08'
)
SELECT l.ngay,COUNT(a.id) AS ho_so,
       COUNT(CASE WHEN a.status='INTERVIEW' THEN 1 END) AS dang_phong_van
FROM lich l LEFT JOIN applications a
  ON a.created_at>=l.ngay AND a.created_at<l.ngay+INTERVAL 1 DAY
GROUP BY l.ngay ORDER BY l.ngay;

-- Q13. So sánh lượt nộp và chuyển trạng thái trong cùng khoảng ngày.
SELECT DATE(created_at) AS ngay,to_status,COUNT(*) AS so_su_kien
FROM application_histories
WHERE created_at>='2026-12-02' AND created_at<'2026-12-09'
GROUP BY DATE(created_at),to_status ORDER BY ngay,to_status;

-- Q14. Đọc cột key, type, rows. Trình tối ưu có thể chọn quét bảng nhỏ.
EXPLAIN SELECT id FROM applications WHERE job_id=5 AND status='INTERVIEW';

