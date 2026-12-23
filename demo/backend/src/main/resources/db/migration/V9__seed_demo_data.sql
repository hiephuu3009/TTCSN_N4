-- Shared demo week. Only attach fixtures to the original V2 demo identities.
-- No user IDs, private CV contents or file paths are copied from a developer database.
SET @nt = (SELECT MaNguoiDung FROM NGUOIDUNG
           WHERE TenDangNhap='ntdemo' AND Email='nt@demo.vn' AND LoaiTaiKhoan='EMPLOYER' AND NgayXoa IS NULL);
SET @uv = (SELECT MaNguoiDung FROM NGUOIDUNG
           WHERE TenDangNhap='uvdemo' AND Email='uv@demo.vn' AND LoaiTaiKhoan='SEEKER' AND NgayXoa IS NULL);
SET @nganh = (SELECT MaDanhMuc FROM DANHMUC WHERE DuongDanRutGon='cong-nghe-thong-tin' LIMIT 1);

CREATE TEMPORARY TABLE demo_v9 (
    stt INT PRIMARY KEY,
    ten VARCHAR(180) NOT NULL,
    ngay DATETIME NOT NULL,
    ket_qua VARCHAR(20),
    ma_tin BIGINT,
    ma_don BIGINT
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO demo_v9 (stt,ten,ngay,ket_qua) VALUES
    (1,'[N4-V9] Lập trình viên Java',     '2026-11-16 09:00:00','SUBMITTED'),
    (2,'[N4-V9] Kiểm thử phần mềm',       '2026-11-17 09:00:00','INTERVIEW'),
    (3,'[N4-V9] Phát triển giao diện',   '2026-11-17 10:00:00','WITHDRAWN'),
    (4,'[N4-V9] Phân tích dữ liệu',      '2026-11-22 09:00:00','HIRED'),
    (5,'[N4-V9] Phát triển ứng dụng web','2026-11-22 10:00:00','SUBMITTED'),
    (6,'[N4-V9] Thực tập sinh SQL',      '2026-11-22 11:00:00',NULL);

-- A collision belongs to the existing database. Do not change its job or create applications for it.
DELETE d FROM demo_v9 d JOIN TINTUYENDUNG j
    ON j.MaNhaTuyenDung=@nt AND CAST(j.TieuDe AS BINARY)=CAST(d.ten AS BINARY);

SET @ten_cv = '[N4-V9] CV công nghệ thông tin';
SET @noi_dung = JSON_OBJECT('fullName','Nguyễn Minh Anh','email','uv@demo.vn',
    'objective','Phát triển ứng dụng web và kiểm thử phần mềm.',
    'skills',JSON_ARRAY(JSON_OBJECT('name','Java','level',80),JSON_OBJECT('name','SQL','level',85)));

START TRANSACTION;

INSERT INTO CV (MaUV,TenCV,LoaiCV,MaMau,NoiDungJSON,MacDinh,CongKhai,NgayTao,NgayCapNhat)
SELECT @uv,@ten_cv,'ONLINE','t0',@noi_dung,0,0,'2026-11-16 07:00:00','2026-11-16 07:00:00'
WHERE @uv IS NOT NULL AND @nt IS NOT NULL AND @nganh IS NOT NULL
  AND EXISTS (SELECT 1 FROM demo_v9)
  AND NOT EXISTS (SELECT 1 FROM CV WHERE MaUV=@uv AND TenCV=@ten_cv COLLATE utf8mb4_unicode_ci);
SET @cv = IF(ROW_COUNT()=1,LAST_INSERT_ID(),NULL);

INSERT INTO TINTUYENDUNG
    (MaNhaTuyenDung,MaNganhNghe,TieuDe,DiaDiem,LoaiHinh,CapBac,KinhNghiem,
     SoLuongTuyen,SoLuongDaTuyen,LuongToiThieu,LuongToiDa,NoiDung,YeuCau,QuyenLoi,
     HanNopHoSo,TrangThai,NgayDang,NgayCapNhat)
SELECT @nt,@nganh,ten,'Hà Nội','Toàn thời gian','Nhân viên (Junior)','Chưa yêu cầu',
       IF(stt=4,1,2),IF(ket_qua='HIRED',1,0),10000000,16000000,
       CONCAT('Tham gia dự án JobWeb ở vị trí ',SUBSTRING(ten,9),'.'),
       'Biết SQL, Git và quy trình phát triển phần mềm.','Được đào tạo và hướng dẫn tại dự án.',
       '2030-12-31','APPROVED',ngay-INTERVAL 1 HOUR,ngay+INTERVAL 1 HOUR
FROM demo_v9 WHERE @cv IS NOT NULL ORDER BY stt;

UPDATE demo_v9 d JOIN TINTUYENDUNG j ON j.MaNhaTuyenDung=@nt AND CAST(j.TieuDe AS BINARY)=CAST(d.ten AS BINARY)
SET d.ma_tin=j.MaTin WHERE @cv IS NOT NULL;

INSERT INTO UNGTUYEN
    (MaTin,MaUV,MaCV,BanChupCVJSON,ThuGioiThieu,TrangThai,ThoiGianPhongVan,
     DiaDiemPhongVan,NgayUngTuyen,NgayCapNhat)
SELECT ma_tin,@uv,@cv,
       JSON_OBJECT('cvId',CAST(@cv AS UNSIGNED),'title',@ten_cv,'cvType','ONLINE','templateCode','t0',
                   'fullName','Nguyễn Minh Anh','email','uv@demo.vn','content',CAST(@noi_dung AS JSON)),
       'Tôi mong muốn tham gia dự án JobWeb và phát triển kỹ năng chuyên môn.',ket_qua,
       IF(ket_qua='INTERVIEW','2026-11-24 09:00:00',NULL),
       IF(ket_qua='INTERVIEW','Phòng họp TechCorp',NULL),ngay,
       IF(ket_qua='SUBMITTED',ngay,ngay+INTERVAL 1 HOUR)
FROM demo_v9 WHERE ma_tin IS NOT NULL AND ket_qua IS NOT NULL ORDER BY stt;

UPDATE demo_v9 d JOIN UNGTUYEN a ON a.MaTin=d.ma_tin AND a.MaUV=@uv AND a.MaCV=@cv
SET d.ma_don=a.MaUngTuyen;

INSERT INTO LICHSUUNGTUYEN (MaUngTuyen,MaNguoiThucHien,TrangThaiCu,TrangThaiMoi,GhiChu,NgayTao)
SELECT ma_don,@uv,NULL,'SUBMITTED','Ứng viên nộp hồ sơ.',ngay FROM demo_v9 WHERE ma_don IS NOT NULL;

INSERT INTO LICHSUUNGTUYEN (MaUngTuyen,MaNguoiThucHien,TrangThaiCu,TrangThaiMoi,GhiChu,NgayTao)
SELECT ma_don,IF(ket_qua='WITHDRAWN',@uv,@nt),'SUBMITTED',ket_qua,
       CASE ket_qua WHEN 'WITHDRAWN' THEN 'Ứng viên rút hồ sơ.'
                    WHEN 'HIRED' THEN 'Đã tuyển đủ chỉ tiêu.' ELSE 'Đã hẹn phỏng vấn.' END,
       ngay+INTERVAL 1 HOUR
FROM demo_v9 WHERE ma_don IS NOT NULL AND ket_qua<>'SUBMITTED';

INSERT INTO VIECLAMDALUU (MaUV,MaTin,NgayLuu)
SELECT @uv,ma_tin,ngay FROM demo_v9 WHERE ma_tin IS NOT NULL AND stt=6;

COMMIT;
DROP TEMPORARY TABLE demo_v9;
