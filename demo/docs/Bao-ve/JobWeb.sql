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
SELECT LoaiTaiKhoan, COUNT(*) AS so_tai_khoan
FROM NGUOIDUNG WHERE NgayXoa IS NULL GROUP BY LoaiTaiKhoan;

-- Q04. Chọn tin của ntdemo để uvdemo nộp, kiểm tra lại ngay trước demo.
SELECT j.MaTin, j.TieuDe, j.HanNopHoSo, j.SoLuongTuyen-j.SoLuongDaTuyen AS con_tuyen
FROM TINTUYENDUNG j JOIN NGUOIDUNG e ON e.MaNguoiDung=j.MaNhaTuyenDung
JOIN NGUOIDUNG s ON s.TenDangNhap='uvdemo' AND s.LoaiTaiKhoan='SEEKER'
WHERE e.TenDangNhap='ntdemo' AND e.TrangThai='ACTIVE' AND e.NgayXoa IS NULL
  AND s.TrangThai='ACTIVE' AND s.NgayXoa IS NULL
  AND j.TrangThai='APPROVED' AND j.NgayXoa IS NULL
  AND (j.HanNopHoSo IS NULL OR j.HanNopHoSo>=CURDATE()) AND j.SoLuongDaTuyen<j.SoLuongTuyen
  AND NOT EXISTS (SELECT 1 FROM UNGTUYEN a WHERE a.MaTin=j.MaTin
                  AND a.MaUV=s.MaNguoiDung AND a.TrangThai<>'WITHDRAWN')
ORDER BY j.MaTin LIMIT 5;

-- Q05. Đếm lượt nộp mỗi tin, giữ cả tin chưa có đơn. Đối chiếu số ứng viên riêng biệt.
SELECT j.MaTin,j.TieuDe,COUNT(a.MaUngTuyen) AS luot_nop,COUNT(DISTINCT a.MaUV) AS so_nguoi
FROM TINTUYENDUNG j LEFT JOIN UNGTUYEN a ON a.MaTin=j.MaTin
WHERE j.NgayXoa IS NULL GROUP BY j.MaTin,j.TieuDe
ORDER BY luot_nop DESC,j.MaTin LIMIT 8;

-- Q06. Tin nhận từ hai lượt nộp trở lên, gồm cả lượt đã rút.
SELECT MaTin, COUNT(*) AS luot FROM UNGTUYEN
GROUP BY MaTin HAVING COUNT(*)>=2 ORDER BY luot DESC,MaTin;

-- Q07. Các CV mặc định trùng nhau ở cùng ứng viên. Kỳ vọng không có dòng.
SELECT MaUV, COUNT(*) AS so_mac_dinh FROM CV
WHERE MacDinh=1 AND NgayXoa IS NULL
GROUP BY MaUV HAVING COUNT(*)>1;

-- Q08. Phát hiện nhiều đơn chưa rút cho cùng cặp người và tin.
SELECT MaUV,MaTin,COUNT(*) AS so_don FROM UNGTUYEN
WHERE TrangThai<>'WITHDRAWN' GROUP BY MaUV,MaTin HAVING COUNT(*)>1;

-- Q09. Lịch sử đơn mới nhất của uvdemo. Không xuất CV hay thông tin liên lạc.
SELECT h.MaUngTuyen,h.TrangThaiCu,h.TrangThaiMoi,h.NgayTao
FROM LICHSUUNGTUYEN h
WHERE h.MaUngTuyen=(SELECT MAX(a.MaUngTuyen) FROM UNGTUYEN a
  JOIN NGUOIDUNG u ON u.MaNguoiDung=a.MaUV WHERE u.TenDangNhap='uvdemo')
ORDER BY h.NgayTao,h.MaLichSu;

-- Q10. Đối chiếu số đã tuyển. Điều kiện HIRED ở ON giữ các tin có 0 người được tuyển.
SELECT j.MaTin,j.SoLuongTuyen,j.SoLuongDaTuyen,COUNT(a.MaUngTuyen) AS thuc_te
FROM TINTUYENDUNG j LEFT JOIN UNGTUYEN a ON a.MaTin=j.MaTin AND a.TrangThai='HIRED'
GROUP BY j.MaTin,j.SoLuongTuyen,j.SoLuongDaTuyen
HAVING j.SoLuongDaTuyen<>COUNT(a.MaUngTuyen) OR j.SoLuongDaTuyen>j.SoLuongTuyen;

-- Q11. So sánh với kỳ Tất cả của API, tính theo ngày tạo và trạng thái hiện tại.
SELECT COUNT(*) AS tong,
       COALESCE(SUM(TrangThai IN ('ACCEPTED','HIRED')),0) AS da_tiep_nhan,
       COALESCE(SUM(TrangThai='INTERVIEW'),0) AS phong_van,
       COALESCE(ROUND(100.0*SUM(TrangThai IN ('ACCEPTED','HIRED','INTERVIEW'))
                     /NULLIF(COUNT(*),0),1),0) AS ty_le_tiep_nhan,
       COALESCE(ROUND(100.0*SUM(TrangThai='INTERVIEW')/NULLIF(COUNT(*),0),1),0) AS ty_le_pv
FROM UNGTUYEN
WHERE NgayUngTuyen>='2020-01-01' AND NgayUngTuyen<CURDATE()+INTERVAL 1 DAY;

-- Q12. Lịch liên tục, kể cả ngày 0 đơn. Sửa cả hai mốc để đổi kỳ ngắn.
WITH RECURSIVE lich AS (
  SELECT DATE('2026-12-02') AS ngay
  UNION ALL SELECT ngay+INTERVAL 1 DAY FROM lich WHERE ngay<'2026-12-08'
)
SELECT l.ngay,COUNT(a.MaUngTuyen) AS ho_so,
       COUNT(CASE WHEN a.TrangThai='INTERVIEW' THEN 1 END) AS dang_phong_van
FROM lich l LEFT JOIN UNGTUYEN a
  ON a.NgayUngTuyen>=l.ngay AND a.NgayUngTuyen<l.ngay+INTERVAL 1 DAY
GROUP BY l.ngay ORDER BY l.ngay;

-- Q13. So sánh lượt nộp và chuyển trạng thái trong cùng khoảng ngày.
SELECT DATE(NgayTao) AS ngay,TrangThaiMoi,COUNT(*) AS so_su_kien
FROM LICHSUUNGTUYEN
WHERE NgayTao>='2026-12-02' AND NgayTao<'2026-12-09'
GROUP BY DATE(NgayTao),TrangThaiMoi ORDER BY ngay,TrangThaiMoi;

-- Q14. Đọc cột key, type, rows. Trình tối ưu có thể chọn quét bảng nhỏ.
EXPLAIN SELECT MaUngTuyen FROM UNGTUYEN WHERE MaTin=5 AND TrangThai='INTERVIEW';

