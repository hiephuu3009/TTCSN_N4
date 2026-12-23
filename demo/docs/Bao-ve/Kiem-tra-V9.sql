-- MySQL 8, chọn CSDL jobweb. Chỉ đếm dữ liệu mẫu V9, không phụ thuộc ID tự tăng.
-- Kỳ vọng khi chưa chỉnh sửa: 6 tin, 1 đã tuyển, 5 đơn (1 + 2 + 2), 8 sự kiện, 1 lượt lưu và 1 CV.
SELECT COUNT(*) AS tin, SUM(SoLuongDaTuyen) AS da_tuyen FROM TINTUYENDUNG WHERE TieuDe LIKE '[N4-V9]%';
SELECT DATE(a.NgayUngTuyen) AS ngay,COUNT(*) AS don,GROUP_CONCAT(a.TrangThai ORDER BY a.TrangThai) AS trang_thai FROM UNGTUYEN a JOIN TINTUYENDUNG j ON j.MaTin=a.MaTin WHERE j.TieuDe LIKE '[N4-V9]%' GROUP BY DATE(a.NgayUngTuyen) ORDER BY ngay;
SELECT COUNT(*) AS lich_su FROM LICHSUUNGTUYEN h JOIN UNGTUYEN a ON h.MaUngTuyen=a.MaUngTuyen JOIN TINTUYENDUNG j ON a.MaTin=j.MaTin WHERE j.TieuDe LIKE '[N4-V9]%';
SELECT COUNT(*) AS luu FROM VIECLAMDALUU v JOIN TINTUYENDUNG j ON v.MaTin=j.MaTin WHERE j.TieuDe LIKE '[N4-V9]%';
SELECT COUNT(*) AS cv FROM CV WHERE TenCV LIKE '[N4-V9]%';
