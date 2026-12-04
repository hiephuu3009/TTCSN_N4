# JOBWEB — DANH MỤC NGHIỆM THU UAT (FR1 – FR10 & BẢO MẬT)

> **Hệ thống:** Website Hỗ trợ Tìm kiếm & Tuyển dụng Việc làm (**JobWeb**)  
> **Phiên bản:** Production 1.0 (Hoàn thiện 12/12 Phase)  
> **Môi trường kiểm thử:** Backend Spring Boot 3.4.3 (Java 21) + MySQL 8.0 / H2 Test Profile + Frontend Vite Vanilla ES6 (Slate & Corporate Blue)

---

## 1. Tài khoản Demo Kiểm thử (Seed V2)

| Vai trò | Email | Username | Số điện thoại | Mật khẩu | Trạng thái mặc định |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Quản trị viên (Admin)** | `admin@demo.vn` | `admin` | `0900000001` | `123456` | `ACTIVE` |
| **Nhà tuyển dụng (Employer)** | `nt@demo.vn` | `ntdemo` | `0900000002` | `123456` | `ACTIVE` · `VERIFIED` |
| **Ứng viên (Seeker)** | `uv@demo.vn` | `uvdemo` | `0900000003` | `123456` | `ACTIVE` |

---

## 2. Ma trận Kịch bản Nghiệm thu Chức năng (FR1 – FR10)

### FR1 — Xác thực, Phân quyền RBAC, Chống Brute-force & Hồ sơ Cá nhân

| Mã TC | Luồng kiểm thử | Loại | Thao tác thực hiện | Kết quả mong đợi | Trạng thái |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **UAT-FR1-01** | Đăng ký Ứng viên mới | Chính | Mở Modal Đăng ký, chọn *Ứng viên*, nhập đầy đủ username/email/SĐT/họ tên/mật khẩu, bấm Đăng ký | HTTP `201`, tự tạo `seeker_profiles`, tạo thông báo chào mừng, đăng nhập ngay vào `PortalShell` | ✅ Pass |
| **UAT-FR1-02** | Đăng ký Nhà tuyển dụng mới | Chính | Chọn *Nhà tuyển dụng* -> giao diện tự đổi nhãn & hiển thị ô *Mã số thuế*, nhập hợp lệ và gửi | HTTP `201`, tự tạo `employer_profiles` ở trạng thái `PENDING`, chuyển sang `WorkspaceShell` | ✅ Pass |
| **UAT-FR1-03** | Đăng ký trùng thông tin / leo thang ADMIN | Lỗi | Gửi trùng username/email/SĐT/MST hoặc gửi `role=ADMIN` | Trùng trả `409 Conflict` kèm `errors` từng trường; `role=ADMIN` trả `400 Bad Request` | ✅ Pass |
| **UAT-FR1-04** | Đăng nhập đa định danh & Refresh Token | Chính | Đăng nhập lần lượt bằng Email, SĐT, Username; gọi `/api/v1/auth/refresh` với HttpOnly Cookie | HTTP `200`, cấp Access Token (15 phút) và Refresh Token HttpOnly Cookie (7 ngày) | ✅ Pass |
| **UAT-FR1-05** | Chống Brute-force 5 lần & Tài khoản bị khóa | Lỗi | Nhập sai mật khẩu 5 lần liên tiếp; hoặc đăng nhập bằng tài khoản `LOCKED` | Lần thứ 5 khóa `lock_until = NOW + 15 phút` trả `423 Locked`; tài khoản `LOCKED` trả `423 Locked` | ✅ Pass |
| **UAT-FR1-06** | Đổi mật khẩu | Chính / Lỗi | Đổi mật khẩu đúng mật khẩu cũ; thử gửi sai mật khẩu cũ | Đúng trả `200`; sai mật khẩu cũ trả `400 Bad Request` | ✅ Pass |
| **UAT-FR1-07** | Cập nhật Hồ sơ Cá nhân & Upload Avatar | Chính / Lỗi | Cập nhật thông tin tại `#/seeker/profile`; tải ảnh PNG/JPG/WebP ≤ 3MB; thử đổi đuôi `.txt` thành `.png` | Ảnh hợp lệ lưu tên UUID và xóa ảnh cũ trên đĩa; tệp giả mạo bị Magic Bytes chặn trả `400`; trùng email/SĐT trả `409` | ✅ Pass |

---

### FR2 — Hệ thống CV Trực tuyến (4 Mẫu In A4) & Tải lên PDF/DOC/DOCX

| Mã TC | Luồng kiểm thử | Loại | Thao tác thực hiện | Kết quả mong đợi | Trạng thái |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **UAT-FR2-01** | Tạo & Sửa CV trực tuyến | Chính | Truy cập `#/seeker/cvs`, tạo CV mới với mục tiêu, học vấn, kinh nghiệm, kỹ năng (%) và mẫu `t0..t3` | HTTP `201/200`, hiển thị badge `CV trực tuyến`, CV đầu tiên tự đặt `Mặc định` | ✅ Pass |
| **UAT-FR2-02** | Xem trước 4 mẫu & In / Xuất PDF A4 | Chính | Mở Xem trước CV, đổi qua lại 4 mẫu (`Cơ bản`, `Rực rỡ`, `Thiên nhiên`, `Thanh lịch`), bấm *In / Xuất PDF* | Cập nhật giao diện tức thì; `@media print` chỉ in tờ CV A4, ẩn toàn bộ header/sidebar/modal chrome | ✅ Pass |
| **UAT-FR2-03** | Tải lên & Thay thế tệp PDF/DOC/DOCX | Chính / Lỗi | Upload PDF/DOCX ≤ 5MB; thay bằng tệp mới; thử upload tệp `.txt` giả mạo `.pdf` | Tệp hợp lệ lưu tên UUID, thay tệp tự xóa tệp cũ trên ổ đĩa; tệp giả mạo bị chặn bởi Magic Bytes (`400`) | ✅ Pass |
| **UAT-FR2-04** | Duy nhất 1 CV mặc định & Công khai tìm việc | Chính | Bật `Mặc định` ở CV số 2; bật `Đang tìm việc` (`is_public = true`) | CV số 1 tự tắt `Mặc định`; CV bật công khai xuất hiện trong Kho CV của NTD | ✅ Pass |
| **UAT-FR2-05** | Chặn xóa CV đang ứng tuyển & Chống IDOR | Lỗi | Xóa CV đang gắn đơn `SUBMITTED/REVIEWING/ACCEPTED/INTERVIEW`; User B sửa/xóa CV của User A | Đang gắn đơn trả `400`; đơn đã `REJECTED` cho xóa mềm vào Thùng rác; User B tác động CV User A trả `403` | ✅ Pass |

---

### FR3 — Cổng Tìm kiếm Việc làm, Lọc 6 Tiêu chí & Chi tiết Việc làm / Công ty

| Mã TC | Luồng kiểm thử | Loại | Thao tác thực hiện | Kết quả mong đợi | Trạng thái |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **UAT-FR3-01** | Tìm kiếm kết hợp 6 bộ lọc, sắp xếp & phân trang | Chính | Tại `#/`, nhập từ khóa + lọc Địa điểm, Ngành nghề, Hình thức, Kinh nghiệm, Khoảng lương, Cấp bậc + sắp xếp | Trả đúng danh sách tin khớp điều kiện, phân trang hoạt động, nút *Đặt lại bộ lọc* xóa sạch điều kiện | ✅ Pass |
| **UAT-FR3-02** | Cách ly tin không công khai | Lỗi | Kiểm tra kết quả `/api/v1/jobs` và `/api/v1/jobs/{id}` với tin `DRAFT`, `PENDING`, `REJECTED`, `HIDDEN`, `CLOSED`, hết hạn, hoặc NTD `LOCKED` | Không có tin nào ngoài `APPROVED` còn hạn của NTD `ACTIVE` lọt ra tìm kiếm công khai | ✅ Pass |
| **UAT-FR3-03** | Chi tiết việc làm, đếm lượt xem & Hồ sơ công ty | Chính | Guest/Seeker xem chi tiết tin; Chủ tin/Admin xem chi tiết; mở Modal Công ty & copy link chia sẻ | Guest/Seeker làm tăng `view_count`, Chủ tin/Admin không làm tăng; Modal công ty không lộ `taxCode` | ✅ Pass |
| **UAT-FR3-04** | Tham số lọc sai / SQL Injection | Lỗi | Truyền `sort=invalid` hoặc chuỗi SQL Injection vào `keyword` | `sort` sai trả `400`; chuỗi SQL Injection được bind tham số an toàn, trả `200` không lỗi | ✅ Pass |

---

### FR4 — Việc làm Đã lưu

| Mã TC | Luồng kiểm thử | Loại | Thao tác thực hiện | Kết quả mong đợi | Trạng thái |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **UAT-FR4-01** | Lưu & Bỏ lưu realtime | Chính | Bấm Lưu trên Job Card hoặc Job Detail Modal; kiểm tra `#/seeker/saved` và bấm Bỏ lưu | Đồng bộ trạng thái nút tức thì, danh sách sắp xếp `saved_at DESC` | ✅ Pass |
| **UAT-FR4-02** | Tin hết hạn & Phân quyền | Lỗi | Xem tin đã quá hạn trong danh sách đã lưu; NTD gọi `/api/v1/seeker/saved-jobs` | Tin quá hạn gắn badge `Đã hết hạn` và vô hiệu hóa nút *Ứng tuyển*; NTD bị chặn `403` | ✅ Pass |

---

### FR5 — Luồng Ứng tuyển Đóng băng CV Snapshot, Timeline & Rút hồ sơ

| Mã TC | Luồng kiểm thử | Loại | Thao tác thực hiện | Kết quả mong đợi | Trạng thái |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **UAT-FR5-01** | Ứng tuyển bằng CV sẵn có & Upload trực tiếp | Chính | Nộp hồ sơ vào tin `APPROVED` bằng CV sẵn có (ưu tiên CV mặc định) hoặc tải tệp PDF mới + thư giới thiệu | HTTP `201`, lưu `cv_snapshot_json`, ghi `application_histories` (`SUBMITTED`), bắn thông báo `NEW_APPLICATION` cho NTD | ✅ Pass |
| **UAT-FR5-02** | Bất biến dữ liệu CV Snapshot | Chính | Sau khi nộp hồ sơ, chỉnh sửa tiêu đề & nội dung CV gốc rồi xem lại đơn ứng tuyển từ cả Seeker và Employer | `cv_snapshot_json` giữ nguyên nguyên bản thời điểm nộp | ✅ Pass |
| **UAT-FR5-03** | Chặn nộp trùng, tin hết hạn & IDOR CV | Lỗi | Nộp lại cùng 1 tin khi chưa rút; nộp vào tin `PENDING`/quá hạn; dùng `cvId` của Seeker khác | Nộp trùng trả `409`; tin chưa duyệt/quá hạn trả `400`; dùng CV người khác trả `403` | ✅ Pass |
| **UAT-FR5-04** | Theo dõi Timeline & Rút hồ sơ | Chính / Lỗi | Xem `#/seeker/applications`, lọc pill trạng thái, xem Timeline + hộp Lịch phỏng vấn; rút hồ sơ khi `SUBMITTED` vs `REVIEWING` | `SUBMITTED` rút thành công sang `WITHDRAWN`; `REVIEWING` bị chặn `400`; tin gốc đã đóng/xóa vẫn hiển thị an toàn | ✅ Pass |

---

### FR6 — Hồ sơ Doanh nghiệp & Vòng đời Tin tuyển dụng (NTD)

| Mã TC | Luồng kiểm thử | Loại | Thao tác thực hiện | Kết quả mong đợi | Trạng thái |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **UAT-FR6-01** | Cập nhật Hồ sơ Doanh nghiệp & Đổi Mã số thuế | Chính / Lỗi | Cập nhật thông tin & logo tại `#/employer/company`; thay đổi `taxCode`; thử nhập `website=javascript:alert(1)` | Đổi MST tự động reset `verification_status = PENDING` và thông báo toàn bộ Admin; URL độc hại bị chặn `400` | ✅ Pass |
| **UAT-FR6-02** | Tạo tin `DRAFT` / `PENDING` & Validate nghiệp vụ | Chính / Lỗi | NTD `VERIFIED` tạo tin; NTD chưa `VERIFIED` cố đăng tin; nhập `salaryMax < salaryMin` hoặc `deadline < hôm nay` | Chưa `VERIFIED` trả `403`; sai lương/số lượng/hạn nộp trả `400` kèm lỗi inline từng trường | ✅ Pass |
| **UAT-FR6-03** | Sửa tin đang `APPROVED` phải duyệt lại | Chính | NTD chỉnh sửa nội dung tin đang ở trạng thái `APPROVED` | Tin tự chuyển về `PENDING` và gửi thông báo `JOB_MODERATION_PENDING` cho Admin | ✅ Pass |
| **UAT-FR6-04** | Đóng tin thủ công & Xóa tin bảo toàn dữ liệu | Chính / Lỗi | Đóng tin; xóa tin đã có hồ sơ ứng tuyển vs xóa tin chưa có hồ sơ; NTD B sửa/xóa tin NTD A | Tin có hồ sơ tự chuyển `CLOSED` (không mất dữ liệu); chưa có hồ sơ chuyển vào Thùng rác; NTD B bị chặn `403` | ✅ Pass |

---

### FR7 — ATS Xử lý Ứng viên, Kho CV Công khai & Thông báo

| Mã TC | Luồng kiểm thử | Loại | Thao tác thực hiện | Kết quả mong đợi | Trạng thái |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **UAT-FR7-01** | Xử lý hồ sơ ATS & Hẹn phỏng vấn | Chính | Tại `#/employer/candidates`, lọc theo tin/trạng thái, xem CV Snapshot, chuyển `REVIEWING` -> `INTERVIEW` (có lịch & địa điểm) | Cập nhật trạng thái, ghi `application_histories`, bắn thông báo mời phỏng vấn cho Ứng viên | ✅ Pass |
| **UAT-FR7-02** | Validate bắt buộc & Anti-IDOR ATS | Lỗi | Chuyển `INTERVIEW` thiếu thời gian/địa điểm; chuyển `REJECTED` thiếu phản hồi; NTD B xử lý đơn của NTD A | Thiếu dữ liệu bắt buộc trả `400`; NTD B truy cập đơn NTD A trả `403` | ✅ Pass |
| **UAT-FR7-03** | Kho CV Công khai (Talent Pool) | Chính | Truy cập `#/employer/talents`, tìm theo kỹ năng/loại CV, xem CV chuẩn A4 hoặc tải tệp | Chỉ hiển thị CV `is_public = true` của ứng viên `ACTIVE`, không lộ CV riêng tư | ✅ Pass |
| **UAT-FR7-04** | Hộp Thông báo (Notification Drawer) | Chính / Lỗi | Mở chuông thông báo trên `PortalShell` & `WorkspaceShell`, bấm 1 thông báo, bấm *Đánh dấu đã đọc tất cả*; User B đọc thông báo User A | Badge giảm realtime, điều hướng đúng trang đích; User B thao tác thông báo User A trả `403` | ✅ Pass |

---

### FR8 — Quản trị Người dùng & Xác minh Doanh nghiệp (Admin)

| Mã TC | Luồng kiểm thử | Loại | Thao tác thực hiện | Kết quả mong đợi | Trạng thái |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **UAT-FR8-01** | Quản lý Người dùng, Khóa & Xóa mềm | Chính / Lỗi | Tại `#/admin/users`: sửa thông tin, khóa bằng `ReasonModal`, xóa mềm NTD có tin liên quan; Admin tự khóa/tự xóa | Khóa gửi thông báo & ghi Audit Log; xóa mềm trả cảnh báo số lượng tin/hồ sơ/CV; tự khóa/xóa trả `400` | ✅ Pass |
| **UAT-FR8-02** | Xác minh / Từ chối Doanh nghiệp | Chính / Lỗi | Tại `#/admin/employers`: bấm *Xác minh*, *Từ chối* (nhập lý do vs để trống) | Từ chối thiếu lý do trả `400`; thao tác hợp lệ cập nhật trạng thái, gửi thông báo NTD & ghi `audit_logs` | ✅ Pass |
| **UAT-FR8-03** | Bảo vệ RBAC `/api/v1/admin/**` | Lỗi | Dùng token `SEEKER` hoặc `EMPLOYER` gọi mọi API `/api/v1/admin/**` | 100% trả về `403 Forbidden` | ✅ Pass |

---

### FR9 — Kiểm duyệt Tin tuyển dụng & Quản lý Danh mục động

| Mã TC | Luồng kiểm thử | Loại | Thao tác thực hiện | Kết quả mong đợi | Trạng thái |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **UAT-FR9-01** | Kiểm duyệt Tin tuyển dụng | Chính / Lỗi | Tại `#/admin/moderation`: thực hiện `APPROVE`, `REJECT`, `HIDE`, `UNHIDE`; thử `REJECT`/`HIDE` không nhập lý do | Thiếu lý do trả `400`; hợp lệ cập nhật trạng thái, gửi thông báo NTD & ghi `audit_logs` kèm IP | ✅ Pass |
| **UAT-FR9-02** | CRUD Danh mục động | Chính / Lỗi | Tại `#/admin/categories`: thêm/sửa/ẩn/xóa danh mục thuộc 4 nhóm; thử trùng slug | Tự sinh slug duy nhất, danh mục active cập nhật ngay vào bộ lọc công khai; trùng slug trả `409`; ghi `audit_logs` | ✅ Pass |

---

### FR10 — Thống kê Biểu đồ, Xuất CSV, Audit Log & Thùng rác 30 ngày

| Mã TC | Luồng kiểm thử | Loại | Thao tác thực hiện | Kết quả mong đợi | Trạng thái |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **UAT-FR10-01** | Thống kê KPI & Biểu đồ SVG | Chính / Lỗi | Tại `#/admin/stats`: lọc theo kỳ `7D/30D/90D/12M/ALL` và khoảng ngày; nhập `fromDate > toDate` | Hiển thị KPI, SVG Bar Chart 12 tháng, 2 Donut Chart; `fromDate > toDate` trả `400` + lỗi inline | ✅ Pass |
| **UAT-FR10-02** | Xuất CSV UTF-8 BOM & In PDF | Chính | Bấm *Xuất CSV (Excel)* và *In PDF* trên trang Thống kê | Tệp CSV bắt đầu bằng UTF-8 BOM (`0xEF 0xBB 0xBF`), mở tiếng Việt chuẩn trên Excel; In PDF ẩn sidebar/topbar | ✅ Pass |
| **UAT-FR10-03** | Nhật ký Audit Log | Chính | Truy cập `#/admin/logs`, tìm kiếm theo từ khóa/đối tượng, chuyển trang | Hiển thị đầy đủ actor, hành động, đối tượng, lý do, IP và thời gian phân trang chuẩn | ✅ Pass |
| **UAT-FR10-04** | Thùng rác 30 ngày & Dọn rác tự động | Chính / Lỗi | Khôi phục CV/Job/User (kiểm tra trùng email/khóa ngoại); xóa vĩnh viễn + dọn file vật lý; chạy `purgeExpiredItems(30)`; Seeker B khôi phục CV Seeker A | Khôi phục & xóa vĩnh viễn hoạt động đúng phân quyền; rác > 30 ngày bị dọn sạch; Anti-IDOR trả `403` | ✅ Pass |

---

## 3. Nghiệm thu Phi chức năng (Security, Quality & Responsive Polish)

| Hạng mục | Tiêu chuẩn kiểm tra | Kết quả |
| :--- | :--- | :---: |
| **Controller Authorization** | 100% Controller bảo vệ bằng `@PreAuthorize` + `SecurityConfig` default-deny `.anyRequest().authenticated()` | ✅ 21/21 Controller đạt chuẩn |
| **Anti-IDOR Ownership** | Kiểm tra `ownerId == currentUser.id` tại tầng Service cho CV, Job, Company, Application, SavedJob, Notification, Trash | ✅ Xác minh bằng `SecuritySweepIntegrationTest` |
| **Security Headers** | `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin` | ✅ Xác minh tự động |
| **XSS & Zero Legacy** | Escape DOM qua `esc()`, chặn `javascript:` trên URL website & file tải lên, `0` inline handler, `0` `localStorage` DB, `0` `TODO/FIXME`, `0` emoji | ✅ Đạt 100% |
| **Responsive UI** | Kiểm thử thực tế 2 Layout Shell (`PortalShell` & `WorkspaceShell`) trên 3 mốc `375px` (Mobile), `768px` (Tablet), `1440px` (Desktop), không tràn ngang, `0` console error | ✅ Đạt 100% |
| **Design System Lock** | 100% tuân thủ `tokens.css` (Slate & Corporate Blue, `Plus Jakarta Sans` + `Inter`), không cài Bootstrap/Tailwind | ✅ Đạt 100% |

---

## 4. Nghiệm thu Nâng cấp V2 (Phase 12 – Phase 17)

| Mã TC | Phạm vi nâng cấp | Kết quả mong đợi | Trạng thái |
| :--- | :--- | :--- | :---: |
| **UAT-V2-01** | Đa ngôn ngữ `VI / EN` (Phase 12) | Chuyển đổi cờ SVG trên Header không dùng `localStorage`, gửi `Accept-Language`, xuất CSV song ngữ UTF-8 BOM | ✅ Pass (`I18nLocaleIntegrationTest`) |
| **UAT-V2-02** | Menu Tài khoản Cấp 2 (Phase 13) | Dropdown 2 tầng có avatar/logo thật, nhóm accordion theo vai trò, hỗ trợ Tạo nhanh CV & Chuyển tài khoản | ✅ Pass (`AuthIntegrationTest`) |
| **UAT-V2-03** | Bỏ lọc Cấp bậc & Combobox (Phase 14) | 5 bộ lọc nhập & chọn từ gợi ý không dấu song ngữ, giữ tương thích ngược tham số cũ (`level`, `industryId`, `salaryRange`) | ✅ Pass (`PublicJobSearchIntegrationTest`) |
| **UAT-V2-04** | Admin sửa User: Giới tính & Ngày sinh (Phase 15) | Flyway `V3`, modal sửa user có Giới tính + Ngày sinh (`@Past`), đồng bộ 2 chiều `users` ↔ `seeker_profiles` | ✅ Pass (`AdminGovernanceIntegrationTest`) |
| **UAT-V2-05** | CV Trực tuyến 4 mẫu A4: Ảnh, Giới tính & Ngày sinh (Phase 16) | Upload ảnh chân dung `≤ 3MB` (Magic Bytes), khóa `avatarUrl`, tự điền từ profile, hiển thị trên `t0..t3`, bảo toàn snapshot | ✅ Pass (`CvIntegrationTest`) |
| **UAT-V2-06** | Thống kê Admin chuẩn `CODE/` (Phase 17) | Khối Tổng quan (progress bar + biểu đồ) ở trên, 4 thẻ KPI bấm mở tab chi tiết riêng `?tab=...`, hỗ trợ `THIS_MONTH/THIS_QUARTER/THIS_YEAR/LAST_YEAR` | ✅ Pass (`AnalyticsAuditAndTrashIntegrationTest`) |

---

## 4. Nghiệm thu Hệ thống AI Chatbot Gemini (Phase 18 – Phase 21)

| Mã UAT | Hạng mục | Tiêu chí kiểm định | Trạng thái |
| :--- | :--- | :--- | :---: |
| **UAT-AI-01** | Tìm việc bằng ngôn ngữ tự nhiên & Function Calling (Phase 18) | Gemini gọi `search_jobs` qua `PublicJobService`; chỉ trả tin `APPROVED`, còn hạn, không lộ `HIDDEN`/`PENDING`/`DRAFT` hay `taxCode` | ✅ Pass (`ChatbotIntegrationTest`) |
| **UAT-AI-02** | Chống spam & Fallback khi mất API (Phase 18) | Vượt ngưỡng Rate Limit trả `429 Too Many Requests`; khi thiếu `GEMINI_API_KEY` hoặc Gemini lỗi `503/504` tự chuyển `local-fallback` vẫn trả việc làm thật | ✅ Pass (`ChatbotIntegrationTest`) |
| **UAT-AI-03** | Floating Chatbot Widget & Tương tác Job Card (Phase 19) | FAB cố định góc dưới phải, Slate & Blue (`tokens.css`), responsive `1440/768/375px`, ẩn khi in PDF, bấm thẻ việc làm mở `jobDetailModal`, bấm lọc điều hướng `#/?...` | ✅ Pass (`npm run build` 50 modules) |
| **UAT-AI-04** | Đa ngôn ngữ `VI / EN` & Anti-XSS (Phase 19) | Đồng bộ cờ `VI/EN` + `Accept-Language`; escape toàn bộ đầu ra AI qua `esc()`, `0 localStorage`, `0` inline event, `0` emoji | ✅ Pass (Static Scan `0` vi phạm) |
| **UAT-AI-05** | Lưu Lịch sử Hội thoại & Anti-IDOR (Phase 20) | Flyway `V4` (`chat_sessions`, `chat_messages`), user đăng nhập xem/mở/xóa phiên của mình; user khác truy cập trả `403 Forbidden` | ✅ Pass (`ChatbotIntegrationTest`) |
| **UAT-AI-06** | Cá nhân hóa cho Ứng viên (`SEEKER`) (Phase 20) | `get_my_cv_summary` đọc kỹ năng CV mặc định **không gửi email/SĐT PII**; `get_my_applications` tra cứu đơn; ẩn hoàn toàn với Employer | ✅ Pass (`ChatbotIntegrationTest`) |
| **UAT-AI-07** | Smart Model Routing & Prompt-Injection Hardening (Phase 21) | Câu tìm nhanh dùng `gemini-3.5-flash-lite`, câu so sánh/đánh giá CV tự nâng cấp `gemini-3.8-flash`; chặn prompt injection trước khi gọi Gemini (`safety-guard`) | ✅ Pass (`ChatbotIntegrationTest`) |
| **UAT-AI-08** | SSE Streaming thời gian thực (Phase 21) | `POST /api/v1/chatbot/stream` phát tuần tự `event:status` → `event:chunk` → `event:done` kèm thẻ việc làm; UI tự fallback về `/message` nếu mất stream | ✅ Pass (`ChatbotIntegrationTest`) |
