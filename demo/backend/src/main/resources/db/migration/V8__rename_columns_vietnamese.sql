-- Preserve types, indexes and foreign keys. Rebind CHECK clauses within each ALTER.
ALTER TABLE CV
    RENAME COLUMN `id` TO `MaCV`,
    RENAME COLUMN `seeker_id` TO `MaUV`,
    RENAME COLUMN `title` TO `TenCV`,
    RENAME COLUMN `content_json` TO `NoiDungJSON`,
    RENAME COLUMN `file_url` TO `DuongDanFile`,
    RENAME COLUMN `file_name` TO `TenTep`,
    RENAME COLUMN `is_default` TO `MacDinh`,
    RENAME COLUMN `is_public` TO `CongKhai`,
    RENAME COLUMN `deleted_at` TO `NgayXoa`,
    RENAME COLUMN `created_at` TO `NgayTao`,
    RENAME COLUMN `updated_at` TO `NgayCapNhat`;
ALTER TABLE CV
    DROP CHECK chk_cvs_template,
    DROP CHECK chk_cvs_type,
    RENAME COLUMN `cv_type` TO `LoaiCV`,
    RENAME COLUMN `template_code` TO `MaMau`,
    ADD CONSTRAINT chk_cvs_template CHECK (`MaMau` in ('t0','t1','t2','t3')),
    ADD CONSTRAINT chk_cvs_type CHECK (`LoaiCV` in ('ONLINE','UPLOAD'));

ALTER TABLE DANHMUC
    RENAME COLUMN `id` TO `MaDanhMuc`,
    RENAME COLUMN `name` TO `TenDanhMuc`,
    RENAME COLUMN `slug` TO `DuongDanRutGon`,
    RENAME COLUMN `is_active` TO `DangHoatDong`,
    RENAME COLUMN `created_at` TO `NgayTao`;
ALTER TABLE DANHMUC
    DROP CHECK chk_categories_type,
    RENAME COLUMN `type` TO `LoaiDanhMuc`,
    ADD CONSTRAINT chk_categories_type CHECK (`LoaiDanhMuc` in ('INDUSTRY','LOCATION','WORK_TYPE','LEVEL'));

ALTER TABLE LICHSUUNGTUYEN
    RENAME COLUMN `id` TO `MaLichSu`,
    RENAME COLUMN `application_id` TO `MaUngTuyen`,
    RENAME COLUMN `actor_id` TO `MaNguoiThucHien`,
    RENAME COLUMN `from_status` TO `TrangThaiCu`,
    RENAME COLUMN `to_status` TO `TrangThaiMoi`,
    RENAME COLUMN `note` TO `GhiChu`,
    RENAME COLUMN `created_at` TO `NgayTao`;

ALTER TABLE NGUOIDUNG
    RENAME COLUMN `id` TO `MaNguoiDung`,
    RENAME COLUMN `username` TO `TenDangNhap`,
    RENAME COLUMN `email` TO `Email`,
    RENAME COLUMN `phone` TO `SoDienThoai`,
    RENAME COLUMN `dob` TO `NgaySinh`,
    RENAME COLUMN `gender` TO `GioiTinh`,
    RENAME COLUMN `password_hash` TO `MatKhauBam`,
    RENAME COLUMN `failed_attempts` TO `SoLanDangNhapSai`,
    RENAME COLUMN `lock_until` TO `KhoaDen`,
    RENAME COLUMN `deleted_at` TO `NgayXoa`,
    RENAME COLUMN `created_at` TO `NgayTao`,
    RENAME COLUMN `updated_at` TO `NgayCapNhat`;
ALTER TABLE NGUOIDUNG
    DROP CHECK chk_users_role,
    DROP CHECK chk_users_status,
    RENAME COLUMN `role` TO `LoaiTaiKhoan`,
    RENAME COLUMN `status` TO `TrangThai`,
    ADD CONSTRAINT chk_users_role CHECK (`LoaiTaiKhoan` in ('SEEKER','EMPLOYER','ADMIN')),
    ADD CONSTRAINT chk_users_status CHECK (`TrangThai` in ('ACTIVE','LOCKED'));

ALTER TABLE NHATKYQUANTRI
    RENAME COLUMN `id` TO `MaNhatKy`,
    RENAME COLUMN `actor_id` TO `MaNguoiThucHien`,
    RENAME COLUMN `action` TO `HanhDong`,
    RENAME COLUMN `target_type` TO `LoaiDoiTuong`,
    RENAME COLUMN `target_id` TO `MaDoiTuong`,
    RENAME COLUMN `reason` TO `LyDo`,
    RENAME COLUMN `ip_address` TO `DiaChiIP`,
    RENAME COLUMN `created_at` TO `NgayTao`;

ALTER TABLE NHATUYENDUNG
    RENAME COLUMN `user_id` TO `MaNhaTuyenDung`,
    RENAME COLUMN `company_name` TO `TenCongTy`,
    RENAME COLUMN `tax_code` TO `MaSoThue`,
    RENAME COLUMN `representative` TO `NguoiDaiDien`,
    RENAME COLUMN `industry_id` TO `MaNganhNghe`,
    RENAME COLUMN `company_size` TO `QuyMoCongTy`,
    RENAME COLUMN `contact_email` TO `Email`,
    RENAME COLUMN `contact_phone` TO `SoDienThoai`,
    RENAME COLUMN `address` TO `DiaChi`,
    RENAME COLUMN `website` TO `Website`,
    RENAME COLUMN `logo_url` TO `DuongDanLogo`,
    RENAME COLUMN `description` TO `MoTa`,
    RENAME COLUMN `updated_at` TO `NgayCapNhat`;
ALTER TABLE NHATUYENDUNG
    DROP CHECK chk_employer_verification,
    RENAME COLUMN `verification_status` TO `TrangThaiXacMinh`,
    ADD CONSTRAINT chk_employer_verification CHECK (`TrangThaiXacMinh` in ('PENDING','VERIFIED','REJECTED'));

ALTER TABLE PHIENHOITHOAI
    RENAME COLUMN `id` TO `MaPhien`,
    RENAME COLUMN `user_id` TO `MaNguoiDung`,
    RENAME COLUMN `title` TO `TieuDe`,
    RENAME COLUMN `locale` TO `NgonNgu`,
    RENAME COLUMN `created_at` TO `NgayTao`,
    RENAME COLUMN `updated_at` TO `NgayCapNhat`,
    RENAME COLUMN `deleted_at` TO `NgayXoa`;

ALTER TABLE THONGBAO
    RENAME COLUMN `id` TO `MaThongBao`,
    RENAME COLUMN `user_id` TO `MaNguoiDung`,
    RENAME COLUMN `type` TO `LoaiThongBao`,
    RENAME COLUMN `title` TO `TieuDe`,
    RENAME COLUMN `content` TO `NoiDung`,
    RENAME COLUMN `reference_url` TO `LienKetThamChieu`,
    RENAME COLUMN `is_read` TO `DaDoc`,
    RENAME COLUMN `created_at` TO `NgayTao`;

ALTER TABLE TINNHAN
    RENAME COLUMN `id` TO `MaTinNhan`,
    RENAME COLUMN `session_id` TO `MaPhien`,
    RENAME COLUMN `content` TO `NoiDung`,
    RENAME COLUMN `metadata_json` TO `SieuDuLieuJSON`,
    RENAME COLUMN `model_used` TO `MoHinhSuDung`,
    RENAME COLUMN `latency_ms` TO `DoTreMs`,
    RENAME COLUMN `created_at` TO `NgayTao`;
ALTER TABLE TINNHAN
    DROP CHECK chk_chat_messages_role,
    RENAME COLUMN `role` TO `VaiTro`,
    ADD CONSTRAINT chk_chat_messages_role CHECK (`VaiTro` in ('USER','ASSISTANT'));

ALTER TABLE TINTUYENDUNG
    RENAME COLUMN `id` TO `MaTin`,
    RENAME COLUMN `employer_id` TO `MaNhaTuyenDung`,
    RENAME COLUMN `industry_id` TO `MaNganhNghe`,
    RENAME COLUMN `title` TO `TieuDe`,
    RENAME COLUMN `location` TO `DiaDiem`,
    RENAME COLUMN `work_type` TO `LoaiHinh`,
    RENAME COLUMN `level` TO `CapBac`,
    RENAME COLUMN `experience_req` TO `KinhNghiem`,
    RENAME COLUMN `description` TO `NoiDung`,
    RENAME COLUMN `requirements` TO `YeuCau`,
    RENAME COLUMN `benefits` TO `QuyenLoi`,
    RENAME COLUMN `deadline` TO `HanNopHoSo`,
    RENAME COLUMN `moderation_reason` TO `LyDoKiemDuyet`,
    RENAME COLUMN `view_count` TO `LuotXem`,
    RENAME COLUMN `deleted_at` TO `NgayXoa`,
    RENAME COLUMN `created_at` TO `NgayDang`,
    RENAME COLUMN `updated_at` TO `NgayCapNhat`;
ALTER TABLE TINTUYENDUNG
    DROP CHECK chk_jobs_quantity,
    DROP CHECK chk_jobs_salary,
    DROP CHECK chk_jobs_status,
    DROP CHECK chk_jobs_hired_count,
    RENAME COLUMN `quantity` TO `SoLuongTuyen`,
    RENAME COLUMN `hired_count` TO `SoLuongDaTuyen`,
    RENAME COLUMN `salary_min` TO `LuongToiThieu`,
    RENAME COLUMN `salary_max` TO `LuongToiDa`,
    RENAME COLUMN `status` TO `TrangThai`,
    ADD CONSTRAINT chk_jobs_quantity CHECK (`SoLuongTuyen` > 0),
    ADD CONSTRAINT chk_jobs_salary CHECK ((`LuongToiThieu` > 0) and (`LuongToiDa` >= `LuongToiThieu`)),
    ADD CONSTRAINT chk_jobs_status CHECK (`TrangThai` in ('DRAFT','PENDING','APPROVED','REJECTED','HIDDEN','CLOSED')),
    ADD CONSTRAINT chk_jobs_hired_count CHECK (`SoLuongDaTuyen` >= 0);

ALTER TABLE UNGTUYEN
    RENAME COLUMN `id` TO `MaUngTuyen`,
    RENAME COLUMN `job_id` TO `MaTin`,
    RENAME COLUMN `seeker_id` TO `MaUV`,
    RENAME COLUMN `cv_id` TO `MaCV`,
    RENAME COLUMN `cv_snapshot_json` TO `BanChupCVJSON`,
    RENAME COLUMN `cover_letter` TO `ThuGioiThieu`,
    RENAME COLUMN `employer_feedback` TO `PhanHoiNhaTuyenDung`,
    RENAME COLUMN `interview_time` TO `ThoiGianPhongVan`,
    RENAME COLUMN `interview_location` TO `DiaDiemPhongVan`,
    RENAME COLUMN `created_at` TO `NgayUngTuyen`,
    RENAME COLUMN `updated_at` TO `NgayCapNhat`;
ALTER TABLE UNGTUYEN
    DROP CHECK chk_applications_status,
    RENAME COLUMN `status` TO `TrangThai`,
    ADD CONSTRAINT chk_applications_status CHECK (`TrangThai` in ('SUBMITTED','REVIEWING','ACCEPTED','INTERVIEW','HIRED','REJECTED','WITHDRAWN'));

ALTER TABLE UNGVIEN
    RENAME COLUMN `user_id` TO `MaUV`,
    RENAME COLUMN `full_name` TO `HoTen`,
    RENAME COLUMN `dob` TO `NgaySinh`,
    RENAME COLUMN `gender` TO `GioiTinh`,
    RENAME COLUMN `address` TO `DiaChi`,
    RENAME COLUMN `avatar_url` TO `DuongDanAnhDaiDien`,
    RENAME COLUMN `education_summary` TO `HocVan`,
    RENAME COLUMN `experience_summary` TO `KinhNghiem`,
    RENAME COLUMN `updated_at` TO `NgayCapNhat`;

ALTER TABLE VIECLAMDALUU
    RENAME COLUMN `seeker_id` TO `MaUV`,
    RENAME COLUMN `job_id` TO `MaTin`,
    RENAME COLUMN `saved_at` TO `NgayLuu`;
