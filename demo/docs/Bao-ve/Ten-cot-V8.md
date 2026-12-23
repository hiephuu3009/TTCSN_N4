# JobWeb — Đối chiếu tên cột MySQL V7 và V8

Tên bảng giữ nguyên từ V7. Các tên mới chỉ áp dụng cho SQL, không đổi tên trường JSON của API. Bảng kỹ thuật `flyway_schema_history` giữ nguyên.

## CV

| Tên cũ | Tên mới |
|---|---|
| `id` | `MaCV` |
| `seeker_id` | `MaUV` |
| `title` | `TenCV` |
| `cv_type` | `LoaiCV` |
| `template_code` | `MaMau` |
| `content_json` | `NoiDungJSON` |
| `file_url` | `DuongDanFile` |
| `file_name` | `TenTep` |
| `is_default` | `MacDinh` |
| `is_public` | `CongKhai` |
| `deleted_at` | `NgayXoa` |
| `created_at` | `NgayTao` |
| `updated_at` | `NgayCapNhat` |

## DANHMUC

| Tên cũ | Tên mới |
|---|---|
| `id` | `MaDanhMuc` |
| `type` | `LoaiDanhMuc` |
| `name` | `TenDanhMuc` |
| `slug` | `DuongDanRutGon` |
| `is_active` | `DangHoatDong` |
| `created_at` | `NgayTao` |

## LICHSUUNGTUYEN

| Tên cũ | Tên mới |
|---|---|
| `id` | `MaLichSu` |
| `application_id` | `MaUngTuyen` |
| `actor_id` | `MaNguoiThucHien` |
| `from_status` | `TrangThaiCu` |
| `to_status` | `TrangThaiMoi` |
| `note` | `GhiChu` |
| `created_at` | `NgayTao` |

## NGUOIDUNG

| Tên cũ | Tên mới |
|---|---|
| `id` | `MaNguoiDung` |
| `username` | `TenDangNhap` |
| `email` | `Email` |
| `phone` | `SoDienThoai` |
| `dob` | `NgaySinh` |
| `gender` | `GioiTinh` |
| `password_hash` | `MatKhauBam` |
| `role` | `LoaiTaiKhoan` |
| `status` | `TrangThai` |
| `failed_attempts` | `SoLanDangNhapSai` |
| `lock_until` | `KhoaDen` |
| `deleted_at` | `NgayXoa` |
| `created_at` | `NgayTao` |
| `updated_at` | `NgayCapNhat` |

## NHATKYQUANTRI

| Tên cũ | Tên mới |
|---|---|
| `id` | `MaNhatKy` |
| `actor_id` | `MaNguoiThucHien` |
| `action` | `HanhDong` |
| `target_type` | `LoaiDoiTuong` |
| `target_id` | `MaDoiTuong` |
| `reason` | `LyDo` |
| `ip_address` | `DiaChiIP` |
| `created_at` | `NgayTao` |

## NHATUYENDUNG

| Tên cũ | Tên mới |
|---|---|
| `user_id` | `MaNhaTuyenDung` |
| `company_name` | `TenCongTy` |
| `tax_code` | `MaSoThue` |
| `representative` | `NguoiDaiDien` |
| `industry_id` | `MaNganhNghe` |
| `company_size` | `QuyMoCongTy` |
| `contact_email` | `Email` |
| `contact_phone` | `SoDienThoai` |
| `address` | `DiaChi` |
| `website` | `Website` |
| `logo_url` | `DuongDanLogo` |
| `description` | `MoTa` |
| `verification_status` | `TrangThaiXacMinh` |
| `updated_at` | `NgayCapNhat` |

## PHIENHOITHOAI

| Tên cũ | Tên mới |
|---|---|
| `id` | `MaPhien` |
| `user_id` | `MaNguoiDung` |
| `title` | `TieuDe` |
| `locale` | `NgonNgu` |
| `created_at` | `NgayTao` |
| `updated_at` | `NgayCapNhat` |
| `deleted_at` | `NgayXoa` |

## THONGBAO

| Tên cũ | Tên mới |
|---|---|
| `id` | `MaThongBao` |
| `user_id` | `MaNguoiDung` |
| `type` | `LoaiThongBao` |
| `title` | `TieuDe` |
| `content` | `NoiDung` |
| `reference_url` | `LienKetThamChieu` |
| `is_read` | `DaDoc` |
| `created_at` | `NgayTao` |

## TINNHAN

| Tên cũ | Tên mới |
|---|---|
| `id` | `MaTinNhan` |
| `session_id` | `MaPhien` |
| `role` | `VaiTro` |
| `content` | `NoiDung` |
| `metadata_json` | `SieuDuLieuJSON` |
| `model_used` | `MoHinhSuDung` |
| `latency_ms` | `DoTreMs` |
| `created_at` | `NgayTao` |

## TINTUYENDUNG

| Tên cũ | Tên mới |
|---|---|
| `id` | `MaTin` |
| `employer_id` | `MaNhaTuyenDung` |
| `industry_id` | `MaNganhNghe` |
| `title` | `TieuDe` |
| `location` | `DiaDiem` |
| `work_type` | `LoaiHinh` |
| `level` | `CapBac` |
| `experience_req` | `KinhNghiem` |
| `quantity` | `SoLuongTuyen` |
| `hired_count` | `SoLuongDaTuyen` |
| `salary_min` | `LuongToiThieu` |
| `salary_max` | `LuongToiDa` |
| `description` | `NoiDung` |
| `requirements` | `YeuCau` |
| `benefits` | `QuyenLoi` |
| `deadline` | `HanNopHoSo` |
| `status` | `TrangThai` |
| `moderation_reason` | `LyDoKiemDuyet` |
| `view_count` | `LuotXem` |
| `deleted_at` | `NgayXoa` |
| `created_at` | `NgayDang` |
| `updated_at` | `NgayCapNhat` |

## UNGTUYEN

| Tên cũ | Tên mới |
|---|---|
| `id` | `MaUngTuyen` |
| `job_id` | `MaTin` |
| `seeker_id` | `MaUV` |
| `cv_id` | `MaCV` |
| `cv_snapshot_json` | `BanChupCVJSON` |
| `cover_letter` | `ThuGioiThieu` |
| `status` | `TrangThai` |
| `employer_feedback` | `PhanHoiNhaTuyenDung` |
| `interview_time` | `ThoiGianPhongVan` |
| `interview_location` | `DiaDiemPhongVan` |
| `created_at` | `NgayUngTuyen` |
| `updated_at` | `NgayCapNhat` |

## UNGVIEN

| Tên cũ | Tên mới |
|---|---|
| `user_id` | `MaUV` |
| `full_name` | `HoTen` |
| `dob` | `NgaySinh` |
| `gender` | `GioiTinh` |
| `address` | `DiaChi` |
| `avatar_url` | `DuongDanAnhDaiDien` |
| `education_summary` | `HocVan` |
| `experience_summary` | `KinhNghiem` |
| `updated_at` | `NgayCapNhat` |

## VIECLAMDALUU

| Tên cũ | Tên mới |
|---|---|
| `seeker_id` | `MaUV` |
| `job_id` | `MaTin` |
| `saved_at` | `NgayLuu` |
