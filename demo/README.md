# JOBWEB — Hệ thống Tìm kiếm & Tuyển dụng Việc làm

## 📊 Tiến độ Bàn giao Dự án (Auto-updated by Agent)

- **Tiến độ tổng thể:** `22/22 Phase — 100% (12/12 Baseline + 6/6 Upgrade V2 + 4/4 AI Chatbot)`
- **Phase hiện tại:** `Dữ liệu thực hành chung cho Nhóm 4 — Flyway V9`
- **Cập nhật lần cuối:** `2026-12-23 22:25`

| Phase | Phạm vi bàn giao (Vertical Slice) | Trạng thái | Build / Test Gate | Ngày xong |
| :--- | :--- | :---: | :---: | :---: |
| **Phase 0** | Hạ tầng Docker MySQL, Lõi Spring Boot, Flyway V1–V2 | ✅ | `mvn test` (3/3) · MySQL 8 + Flyway V1–V2 + Swagger PASS | 2026-12-02 |
| **Phase 1** | Design System (Slate & Blue), UI Kit & 2 Layout Shell | ✅ | `npm run build` PASS · Responsive 1440/768/375px PASS | 2026-12-02 |
| **Phase 2** | Xác thực, JWT, RBAC & Chống Brute-force (FR1.1–1.2) | ✅ | `mvn test` (9/9) · `npm run build` PASS | 2026-12-02 |
| **Phase 3** | Hồ sơ Cá nhân, Doanh nghiệp & StorageService (FR1.3, FR6.1) | ✅ | `mvn test` (12/12) · `npm run build` PASS | 2026-12-02 |
| **Phase 4** | Cổng Tìm kiếm, Lọc 6 tiêu chí & Chi tiết Việc làm (FR3) | ✅ | `mvn test` (17/17) · `npm run build` PASS | 2026-12-02 |
| **Phase 5** | Hệ thống CV 4 mẫu in A4 & Upload PDF/DOCX (FR2) | ✅ | `mvn test` (20/20) · `npm run build` PASS | 2026-12-02 |
| **Phase 6** | Việc làm đã lưu & Luồng Ứng tuyển Snapshot (FR4, FR5.1) | ✅ | `mvn test` (24/24) · `npm run build` PASS | 2026-12-03 |
| **Phase 7** | Vòng đời Tin tuyển dụng của NTD (FR6.2–6.4) | ✅ | `mvn test` (27/27) · `npm run build` PASS | 2026-12-03 |
| **Phase 8** | ATS Xử lý Ứng viên, Timeline, Kho CV & Thông báo (FR5.2, FR7) | ✅ | `mvn test` (30/30) · `npm run build` PASS | 2026-12-03 |
| **Phase 9** | Quản trị Người dùng, NTD, Kiểm duyệt & Danh mục (FR8, FR9) | ✅ | `mvn test` (33/33) · `npm run build` PASS | 2026-12-03 |
| **Phase 10** | Thống kê Biểu đồ, Xuất CSV, Audit Log & Thùng rác 30 ngày (FR10) | ✅ | `mvn test` (35/35) · `npm run build` PASS | 2026-12-03 |
| **Phase 11** | Security Sweep, Responsive Polish & Nghiệm thu UAT | ✅ | `mvn test` (39/39) · `npm run build` PASS · Browser QA 1440/768/375px PASS | 2026-12-03 |
| **Phase 12** | Nền tảng Đa ngôn ngữ `VI / EN` & Chuyển đổi Ngôn ngữ Toàn cục | ✅ | `mvn test` (41/41) · `npm run build` (46 modules) PASS | 2026-12-03 |
| **Phase 13** | Gộp Chức năng Tài khoản thành Menu Cấp 2 (2-Level Dropdown) | ✅ | `mvn test` (42/42) · `npm run build` (47 modules) PASS | 2026-12-04 |
| **Phase 14** | Bỏ lọc Cấp bậc & Chuyển Bộ lọc sang Combobox (Nhập + Gợi ý) | ✅ | `mvn test` (43/43) · `npm run build` (48 modules) PASS | 2026-12-04 |
| **Phase 15** | Admin Sửa Người dùng: Bổ sung Giới tính & Ngày tháng năm sinh | ✅ | `mvn test` (44/44) · `npm run build` (48 modules) PASS | 2026-12-04 |
| **Phase 16** | CV Trực tuyến 4 mẫu A4: Thêm Ảnh đại diện, Giới tính & Ngày sinh | ✅ | `mvn test` (45/45) · `npm run build` (48 modules) PASS | 2026-12-04 |
| **Phase 17** | Tái cấu trúc Thống kê Admin theo `CODE/` & Nghiệm thu V2 | ✅ | `mvn test` (45/45) · `npm run build` (48 modules) PASS | 2026-12-04 |
| **Phase 18** | Lõi Backend Chatbot & Tích hợp Gemini API Function Calling | ✅ | `mvn test` (51/51) · `npm run build` (48 modules) PASS | 2026-12-04 |
| **Phase 19** | Giao diện Floating Chatbot Widget Song ngữ (`VI/EN`) & Tương tác Việc làm | ✅ | `mvn test` (51/51) · `npm run build` (50 modules) PASS | 2026-12-04 |
| **Phase 20** | Lưu Lịch sử Hội thoại (Flyway `V4`) & Cá nhân hóa cho Ứng viên (`SEEKER`) | ✅ | `mvn test` (53/53) · `npm run build` (50 modules) PASS | 2026-12-04 |
| **Phase 21** | SSE Streaming, Smart Model Routing, Hardening & Nghiệm thu UAT | ✅ | `mvn test` (56/56) · `npm run build` (50 modules) PASS | 2026-12-04 |
| **Phase 17 bổ sung** | Thống kê Admin theo ngày, bảng chi tiết và CSV | ✅ | `mvn test` (59/59) · `npm run build` (50 modules) PASS | 2026-12-23 |
| **Bảo trì V7** | Đổi tên 13 bảng, cập nhật JPA và SQL | ✅ | `mvn test` 59/59, `npm run build` PASS, MySQL 8.0.46 PASS | 2026-12-23 |
| **Bảo trì V8** | Đổi tên 131 cột của 13 bảng, cập nhật JPA và SQL | ✅ | `mvn test` 59/59, `npm run build` PASS, MySQL 8.0.46 PASS | 2026-12-23 |
| **Dữ liệu mẫu V9** | Tuần thực hành tuyển dụng cho Nhóm 4 | ✅ | `mvn test` 59/59, `npm run build` PASS, MySQL mới và nâng cấp từ V8 PASS | 2026-12-23 |

### 📝 Nhật ký Bàn giao theo Bước (Handover Log)

- **[Phase 0] 2026-12-02:** Khởi tạo hạ tầng Docker MySQL 8.0 + Adminer, lõi Spring Boot 3.4.3 (Java 21), chuẩn phản hồi/xử lý lỗi toàn cục, cấu hình OpenAPI/CORS/Security, Flyway `V1__init_schema.sql` (11 bảng 3NF + FULLTEXT & Composite Indexes) và `V2__seed_data.sql` (danh mục, 3 tài khoản demo mật khẩu BCrypt-12 `123456`, 6 tin tuyển dụng đủ 6 trạng thái, 1 CV mẫu, 1 đơn ứng tuyển mẫu).
  - *Files:*
    - Hạ tầng & Luật: `AGENTS.md`, `docker-compose.yml`
    - Backend Core: `backend/pom.xml`, `backend/src/main/resources/application.yml`, `backend/src/main/java/com/jobweb/JobWebApplication.java`
    - Common & Config: `ApiResponse.java`, `PageMeta.java`, `AppException.java`, `GlobalExceptionHandler.java`, `OpenApiConfig.java`, `CorsConfig.java`, `SecurityConfig.java`, `HealthController.java`
    - Flyway Migrations: `V1__init_schema.sql`, `V2__seed_data.sql`
    - Tests: `backend/src/test/resources/application-test.yml`, `backend/src/test/java/com/jobweb/Phase0FoundationTest.java`
  - *Verification:* `mvn clean compile` và `mvn test` xanh 100% (3/3 tests pass). Đã khởi chạy trực tiếp trên MySQL 8.0 (`docker compose up -d`): Flyway migrate thành công `V1` (11 bảng 3NF) & `V2` (3 users, 16 categories, 6 jobs, 1 CV, 1 application), `GET /api/v1/health` trả `200 OK` (`"UP"`), Swagger UI (`/swagger-ui.html`) và `/v3/api-docs` trả `200 OK`. `npm run build` xanh 100%.

- **[Phase 1] 2026-12-02:** Hoàn thiện kiến trúc Frontend Vite + Vanilla ES6 Modules, khóa Design System **Slate & Corporate Blue**, bộ Core Modules, UI Kit và 2 Layout Shell responsive.
  - *Files:*
    - Khởi tạo Vite: `frontend/package.json`, `frontend/vite.config.js`, `frontend/index.html`, `frontend/src/main.js`
    - Design System CSS: `frontend/src/styles/tokens.css`, `frontend/src/styles/base.css`, `frontend/src/styles/layouts.css`, `frontend/src/styles/components.css`
    - Core Modules: `frontend/src/core/dom.js`, `frontend/src/core/icons.js`, `frontend/src/core/apiClient.js`, `frontend/src/core/authStore.js`, `frontend/src/core/router.js`
    - UI Kit & Layouts: `frontend/src/components/modal.js`, `frontend/src/components/toast.js`, `frontend/src/components/table.js`, `frontend/src/layouts/portalLayout.js`, `frontend/src/layouts/workspaceLayout.js`
  - *Verification:* `npm run build` xanh 100% (17 modules, 0 lỗi). Kiểm thử thực tế trên trình duyệt cả `PortalShell` và `WorkspaceShell` tại 3 mốc `1440px`, `768px`, `375px` (0 console errors, drawer mobile hoạt động mượt, `ReasonModal` validate rỗng & đóng bằng phím `ESC`, 4 trạng thái UI hoạt động đầy đủ).

- **[Phase 2] 2026-12-02:** Hoàn thiện hệ thống Xác thực JWT, phân quyền RBAC (`@EnableMethodSecurity`) và cơ chế chống Brute-force (FR1.1–FR1.2).
  - *Files:*
    - Entities & Repositories: `User.java`, `Role.java`, `UserStatus.java`, `VerificationStatus.java`, `SeekerProfile.java`, `EmployerProfile.java`, `Notification.java`, `UserRepository.java`, `SeekerProfileRepository.java`, `EmployerProfileRepository.java`, `NotificationRepository.java`
    - Security & JWT: `JwtProvider.java` (Access Token 15 phút, Refresh Token HttpOnly Cookie 7 ngày), `UserPrincipal.java`, `JwtAuthFilter.java`, `SecurityConfig.java` (`@EnableMethodSecurity` + JSON 401/403 handlers)
    - Auth Module: `RegisterRequest.java`, `LoginRequest.java`, `ChangePasswordRequest.java`, `AuthUserResponse.java`, `AuthResponse.java`, `AuthService.java`, `AuthController.java` (`/register`, `/login`, `/refresh`, `/logout`, `/password`, `/me`)
    - Frontend Auth & Routing: `frontend/src/pages/auth/authModals.js` (Modal Đăng nhập có Ghi nhớ đăng nhập, Modal Đăng ký tự động đổi nhãn & hiện Mã số thuế khi chọn NTD, Modal Đổi mật khẩu), cập nhật `portalLayout.js`, `workspaceLayout.js`, `components.css`, `icons.js`, `main.js` (kết nối `bootstrapAuth()` + Route Guard theo Role)
    - Integration Test: `backend/src/test/java/com/jobweb/AuthIntegrationTest.java`
  - *Verification:* `mvn test` xanh 100% (9/9 tests pass: đăng ký Seeker/Employer tự tạo profile + thông báo chào mừng, trùng username/email/SĐT/MST trả 409, đăng nhập bằng username/email/SĐT + refresh HttpOnly cookie + logout, sai mật khẩu 5 lần bị khóa 15 phút trả 423, chặn tài khoản `LOCKED` trả 423, đổi mật khẩu sai mật khẩu cũ trả 400). `npm run build` xanh 100% (17 modules, 0 lỗi).

- **[Phase 3] 2026-12-02:** Hoàn thiện quản lý Hồ sơ Cá nhân Ứng viên, Hồ sơ Doanh nghiệp NTD và dịch vụ lưu trữ tệp an toàn `LocalStorageService` có kiểm tra Magic Bytes (FR1.3, FR6.1).
  - *Files:*
    - Storage & Static Serving: `StorageConfig.java`, `StorageService.java`, `LocalStorageService.java` (UUID filename, giới hạn ≤ 3MB, kiểm tra MIME + Magic Bytes JPG/PNG/WebP, chống path traversal, tự động xóa ảnh cũ)
    - User & Profile Module: `Category.java`, `CategoryRepository.java`, `SeekerProfileResponse.java`, `UpdateSeekerProfileRequest.java`, `EmployerCompanyResponse.java`, `UpdateEmployerCompanyRequest.java`, `ProfileService.java`, `SeekerProfileController.java` (`GET/PUT /api/v1/seeker/profile`, `POST /avatar`), `EmployerCompanyController.java` (`GET/PUT /api/v1/employer/company`, `POST /logo`)
    - Frontend Pages: `frontend/src/pages/seeker/profilePage.js` (preview ảnh đại diện trước khi lưu, nút mở Đổi mật khẩu), `frontend/src/pages/employer/companyPage.js` (badge trạng thái xác minh `Chờ duyệt`/`Đã xác minh`/`Bị từ chối`, cảnh báo khi chưa xác minh, preview logo), cập nhật `main.js`, `components.css`, `icons.js`
    - Integration Test: `backend/src/test/java/com/jobweb/ProfileStorageIntegrationTest.java`
  - *Verification:* `mvn test` xanh 100% (12/12 tests pass: cập nhật hồ sơ Seeker & chặn trùng email/SĐT 409, chặn NTD truy cập API Seeker 403, NTD đổi MST tự động reset `PENDING` + bắn thông báo cho toàn bộ Admin, chặn file `.txt` đổi đuôi `.png` bằng Magic Bytes trả 400, tự xóa ảnh cũ trên ổ đĩa khi tải ảnh mới). `npm run build` xanh 100% (19 modules, 0 lỗi).

- **[Phase 4] 2026-12-02:** Hoàn thiện Cổng Tìm kiếm Việc làm công khai (Full-Text Search + 6 tiêu chí lọc + sắp xếp + phân trang), Chi tiết Việc làm và Hồ sơ Công khai Doanh nghiệp (FR3).
  - *Files:*
    - Backend Job Module: `JobStatus.java`, `Job.java`, `JobRepository.java`, `JobSearchCriteria.java`, `JobSearchRepository.java` (MySQL 8 FULLTEXT BOOLEAN MODE + LIKE fallback cho H2, chống SQL Injection bằng named parameters & enum whitelist ORDER BY), `JobSearchRequest.java`, `JobCardResponse.java`, `JobDetailResponse.java`, `CompanyPublicResponse.java`, `CategoryOptionsResponse.java`, `PortalStatsResponse.java`, `PublicJobService.java`
    - Public Controllers & Security: `PublicJobController.java` (`GET /api/v1/jobs`, `/api/v1/jobs/stats`, `/api/v1/jobs/{id}`), `PublicCompanyController.java` (`GET /api/v1/companies/{id}`), `PublicCategoryController.java` (`GET /api/v1/categories`), cập nhật `SecurityConfig.java`, `GlobalExceptionHandler.java`, `CategoryRepository.java`
    - Frontend Public Portal: `frontend/src/pages/public/jobFormatters.js`, `frontend/src/pages/public/homePage.js` (Hero banner số liệu thật, tìm kiếm từ khóa + 6 bộ lọc + nút Đặt lại bộ lọc, lưới Job Card Slate & Blue, phân trang, hỗ trợ deep-link `#/?job=...`), `frontend/src/pages/public/jobDetailModal.js` (mô tả/yêu cầu/quyền lợi, badge `Đã hết hạn`, nút Chia sẻ copy link), `frontend/src/pages/public/companyModal.js` (hồ sơ công khai doanh nghiệp + danh sách vị trí đang tuyển), cập nhật `main.js`, `icons.js`, `components.css`
    - Integration Test: `backend/src/test/java/com/jobweb/PublicJobSearchIntegrationTest.java`
  - *Verification:* `mvn test` xanh 100% (17/17 tests pass: tìm kiếm kết hợp 6 tiêu chí lọc + sắp xếp 4 kiểu + phân trang, tin `PENDING/HIDDEN/DRAFT`/hết hạn/đã xóa/NTD bị `LOCKED` không lọt ra API public, validate tham số lỗi trả 400, xem chi tiết tăng `view_count` nhưng không tăng với chủ tin hoặc Admin, API công ty không lộ `taxCode`, danh mục chỉ trả bản ghi `active`, thống kê Hero trả số liệu thật). `npm run build` xanh 100% (24 modules, 0 lỗi).

- **[Phase 5] 2026-12-02:** Hoàn thiện hệ thống quản lý CV trực tuyến 4 mẫu in A4 (`t0..t3`) và tải lên tệp PDF/DOC/DOCX có kiểm tra Magic Bytes & chống xóa CV đang ứng tuyển (FR2).
  - *Files:*
    - Storage Extension: cập nhật `StorageService.java`, `LocalStorageService.java` (`storeCvDocument`: ≤ 5MB, kiểm tra MIME + Magic Bytes PDF/DOC/DOCX, UUID filename, tự xóa tệp cũ khi thay thế)
    - Backend CV & Active-App Guard: `CvType.java`, `Cv.java`, `CvContent.java`, `SaveOnlineCvRequest.java`, `UpdateCvSettingsRequest.java`, `CvResponse.java`, `CvRepository.java`, `CvService.java` (Anti-IDOR `ownerId == currentUser.id`, đảm bảo duy nhất 1 CV mặc định/ứng viên, chặn xóa `400` khi CV gắn đơn ở trạng thái `SUBMITTED/REVIEWING/ACCEPTED/INTERVIEW`), `SeekerCvController.java` (`GET/POST/PUT /api/v1/seeker/cvs`, `POST /upload`, `PATCH /{id}/settings` JSON & multipart, `DELETE /{id}`), `ApplicationStatus.java`, `Application.java`, `ApplicationRepository.java`
    - Frontend CV Engine: `frontend/src/styles/cv-templates.css` (4 mẫu `t0` Cơ bản / `t1` Rực rỡ / `t2` Thiên nhiên / `t3` Thanh lịch + `@media print` chuẩn A4 ẩn header/sidebar/footer), `frontend/src/components/cvRenderer.js` (xem trước, đổi mẫu trực tiếp và nút In / Xuất PDF), `frontend/src/pages/seeker/cvsPage.js` (danh sách CV với badge `CV trực tuyến`/`File tải lên`, `Mặc định`, `Đang tìm việc`, editor động Học vấn/Kinh nghiệm/Kỹ năng %, tải lên & thay thế tệp), cập nhật `main.js`, `icons.js`
    - Integration Test: `backend/src/test/java/com/jobweb/CvIntegrationTest.java`
  - *Verification:* `mvn test` xanh 100% (20/20 tests pass: tạo/sửa CV trực tuyến + đảm bảo 1 CV mặc định duy nhất, Anti-IDOR chặn User B đọc/sửa/xóa CV của User A trả 403 & chặn NTD trả 403, chặn tệp `.txt` giả mạo `.pdf` bằng Magic Bytes trả 400, thay tệp DOCX tự động xóa tệp PDF cũ trên ổ đĩa, chặn xóa CV gắn đơn `INTERVIEW` trả 400 và cho phép xóa mềm khi đơn đã `REJECTED`). `npm run build` xanh 100% (27 modules, 0 lỗi).

- **[Phase 6] 2026-12-03:** Hoàn thiện chức năng Việc làm đã lưu và Luồng Ứng tuyển đóng băng CV Snapshot (FR4, FR5.1).
  - *Files:*
    - Backend Saved Jobs (`modules/job/`): `SavedJobId.java`, `SavedJob.java`, `SavedJobRepository.java`, `SavedJobResponse.java`, `SavedJobService.java` (sắp xếp `saved_at DESC`, gắn cờ `expired`, `alreadyApplied`, `canApply`), `SeekerSavedJobController.java` (`GET /api/v1/seeker/saved-jobs`, `POST/DELETE /api/v1/seeker/saved-jobs/{jobId}`), cập nhật `JobDetailResponse.java` & `PublicJobService.java` (trả trạng thái `saved` & `alreadyApplied` cho Seeker)
    - Backend Application Submission (`modules/application/`): `ApplicationHistory.java`, `ApplicationHistoryRepository.java`, `ApplyJobRequest.java`, `ApplicationResponse.java`, `ApplicationService.java` (chặn tin chưa `APPROVED`/hết hạn/NTD bị khóa trả 400, chặn nộp trùng `status <> WITHDRAWN` trả 409, Anti-IDOR CV trả 403, hỗ trợ chọn CV sẵn có hoặc upload PDF/DOC/DOCX trực tiếp kiểm tra Magic Bytes, chụp độc lập `cv_snapshot_json`, ghi `application_histories` trạng thái `SUBMITTED`, bắn `notifications` loại `NEW_APPLICATION` cho NTD), `ApplicationController.java` (`POST /api/v1/applications` JSON & multipart), cập nhật `ApplicationRepository.java`
    - Frontend Saved Jobs & Apply Flow: `frontend/src/pages/seeker/applyJobModal.js` (chọn CV sẵn có ưu tiên mặc định lên đầu hoặc tải tệp mới ≤ 5MB + thư giới thiệu), `frontend/src/pages/seeker/savedPage.js` (lọc nhanh từ khóa + trạng thái, vô hiệu hóa nút Ứng tuyển khi hết hạn/đã nộp, bỏ lưu realtime), cập nhật `homePage.js` (nút Lưu/Bỏ lưu realtime trên Job Card), `jobDetailModal.js` (nút Lưu/Bỏ lưu & Ứng tuyển đồng bộ realtime), `main.js` (route `/seeker/saved`), `components.css`
    - Integration Test: `backend/src/test/java/com/jobweb/SavedAndApplyIntegrationTest.java`
  - *Verification:* `mvn test` xanh 100% (24/24 tests pass: danh sách việc làm đã lưu sắp xếp `saved_at DESC` kèm cờ `expired`/`canApply` & chặn NTD 403, nộp hồ sơ tạo `application_histories` + thông báo NTD và xác minh `cv_snapshot_json` giữ nguyên bất biến sau khi chỉnh sửa CV gốc, chặn nộp trùng trả 409, chặn nộp vào tin hết hạn hoặc `PENDING` trả 400, Anti-IDOR chặn dùng CV của người khác trả 403, nộp trực tiếp tệp PDF hợp lệ thành công & chặn tệp giả mạo Magic Bytes trả 400). `npm run build` xanh 100% (29 modules, 0 lỗi).

- **[Phase 7] 2026-12-03:** Hoàn thiện quản lý Vòng đời Tin tuyển dụng của Nhà tuyển dụng (FR6.2–6.4).
  - *Files:*
    - Backend Employer Jobs (`modules/job/`): `SaveEmployerJobRequest.java`, `EmployerJobResponse.java`, `DeleteJobResultResponse.java`, `EmployerJobService.java` (chặn NTD chưa `VERIFIED` hoặc `LOCKED` trả 403, validate `salaryMin > 0`, `salaryMax >= salaryMin`, `quantity > 0`, `deadline >= TODAY`, Anti-IDOR ownership, sửa tin đang `APPROVED` tự chuyển về `PENDING` + bắn thông báo `JOB_MODERATION_PENDING` cho toàn bộ Admin, đóng tin thủ công `CLOSED`, xóa tin đã có hồ sơ tự chuyển `CLOSED` để bảo toàn dữ liệu, chưa có hồ sơ thì xóa mềm vào Thùng rác), `EmployerJobController.java` (`GET/POST /api/v1/employer/jobs`, `PUT /{id}`, `PATCH /{id}/close`, `DELETE /{id}`), cập nhật `JobRepository.java` & `ApplicationRepository.java` (batch count hồ sơ theo `jobId`)
    - Frontend Employer Workspace: `frontend/src/pages/employer/myJobsPage.js` (bảng quản lý tin trong `WorkspaceShell` kèm KPI tổng quan, tìm kiếm & lọc trạng thái, hiển thị lý do từ chối/ẩn, Modal Tạo/Sửa tin với nút Lưu nháp & Gửi duyệt, cảnh báo duyệt lại khi sửa tin `APPROVED`, xác nhận Đóng tin & Xóa tin), cập nhật `main.js` (route `/employer/jobs`) và `components.css`
    - Integration Test: `backend/src/test/java/com/jobweb/EmployerJobLifecycleIntegrationTest.java`
  - *Verification:* `mvn test` xanh 100% (27/27 tests pass: chặn NTD chưa xác minh & Seeker đăng tin trả 403, validate lương/hạn nộp sai trả 400, Anti-IDOR chặn NTD khác sửa tin trả 403, sửa tin `APPROVED` tự về `PENDING` & tạo thông báo Admin, xóa tin có hồ sơ tự chuyển `CLOSED` không xóa mềm, xóa tin chưa có hồ sơ xóa mềm vào Thùng rác, đóng tin thủ công `CLOSED`). `npm run build` xanh 100% (30 modules, 0 lỗi).

- **[Phase 8] 2026-12-03:** Hoàn thiện hệ thống ATS Xử lý Ứng viên, Timeline tiến trình, Kho CV Công khai và Hộp Thông báo trong ứng dụng (FR5.2, FR7).
  - *Files:*
    - Backend ATS (`modules/application/`): `ApplicationHistoryItemResponse.java`, `SeekerApplicationSummaryResponse.java`, `SeekerApplicationDetailResponse.java`, `EmployerApplicationResponse.java`, `UpdateApplicationStatusRequest.java`, `ApplicationAtsService.java` (Anti-IDOR ownership cho cả Seeker & Employer, hiển thị an toàn khi tin gốc đã đóng/xóa, rút hồ sơ chỉ cho phép khi `SUBMITTED`, ràng buộc `INTERVIEW` bắt buộc `interviewTime` + `interviewLocation`, `REJECTED` bắt buộc `employerFeedback`, tự ghi `application_histories` và gửi `notifications`), `SeekerApplicationController.java` (`GET /api/v1/seeker/applications`, `GET /{id}`, `PATCH /{id}/withdraw`), `EmployerApplicationController.java` (`GET /api/v1/employer/applications`, `PATCH /{id}/status`), cập nhật `ApplicationRepository.java`, `ApplicationHistoryRepository.java`, `JobRepository.java`
    - Backend Talent Pool & Notifications (`modules/cv/`, `modules/notification/`): `TalentCvResponse.java`, `TalentPoolService.java`, `EmployerTalentController.java` (`GET /api/v1/employer/talents` chỉ trả CV `is_public = true` của ứng viên `ACTIVE`), `NotificationResponse.java`, `NotificationListResponse.java`, `NotificationService.java`, `NotificationController.java` (`GET /api/v1/notifications`, `PATCH /read-all`, `PATCH /{id}/read`), cập nhật `CvRepository.java`, `NotificationRepository.java`
    - Frontend ATS, Timeline, Talent Pool & Notification Drawer: `frontend/src/components/notificationDrawer.js` (tích hợp badge số chưa đọc & drawer thông báo trên Topbar cả `portalLayout.js` và `workspaceLayout.js`), `frontend/src/components/applicationHelpers.js`, `frontend/src/pages/seeker/appsPage.js` (lọc pill trạng thái, Modal chi tiết kèm Timeline tiến trình, hộp Lịch phỏng vấn, xem CV snapshot, rút hồ sơ), `frontend/src/pages/employer/candidatesPage.js` (KPI, lọc theo tin & trạng thái, bảng ứng viên, Modal xử lý ATS + xem CV snapshot), `frontend/src/pages/employer/talentsPage.js` (tìm kiếm Kho CV công khai + xem chuẩn A4 / tải tệp), cập nhật `main.js` và `components.css`
    - End-to-End Test: `backend/src/test/java/com/jobweb/AtsTimelineAndNotificationE2ETest.java`
  - *Verification:* `mvn test` xanh 100% (30/30 tests pass: trọn vòng đời E2E `NTD đăng tin -> Duyệt -> Ứng viên nộp -> Sửa CV gốc -> NTD xem snapshot không đổi -> REVIEWING -> INTERVIEW -> Ứng viên xem Timeline 3 bước -> Tin gốc bị đóng/xóa vẫn hiển thị an toàn -> Kiểm tra & đánh dấu đã đọc thông báo`; kiểm thử Anti-IDOR 403, validate thiếu lịch phỏng vấn/phản hồi từ chối 400, luật rút hồ sơ `SUBMITTED` vs `REVIEWING`, và Talent Pool chỉ trả CV `is_public = true`). `npm run build` xanh 100% (35 modules, 0 lỗi).

- **[Phase 9] 2026-12-03:** Hoàn thiện phân hệ Quản trị Người dùng, Xác minh Doanh nghiệp, Kiểm duyệt Tin tuyển dụng, Quản lý Danh mục động và ghi nhận tự động `audit_logs` (FR8, FR9).
  - *Files:*
    - Backend Admin & Audit Log (`modules/admin/`): `AuditLog.java`, `AuditLogRepository.java`, `AuditLogService.java` (tự động ghi nhận `actor_id`, `action`, `target_type`, `target_id`, `reason`, `ip_address` hỗ trợ `X-Forwarded-For`), `AdminUserResponse.java`, `AdminUpdateUserRequest.java`, `AdminDeleteUserResponse.java`, `LockUserRequest.java`, `VerifyEmployerRequest.java`, `AdminUserService.java`, `AdminUserController.java` (`GET/PUT/DELETE /api/v1/admin/users/{id}`, `PATCH /lock`, `PATCH /verify` + gửi thông báo + cảnh báo số tin/hồ sơ/CV liên quan khi xóa mềm), `AdminJobResponse.java`, `ModerateJobRequest.java`, `AdminJobService.java`, `AdminJobController.java` (`GET /api/v1/admin/jobs`, `PATCH /{id}/moderate` bắt buộc nhập lý do khi `REJECT`/`HIDE` + gửi thông báo NTD), `AdminCategoryResponse.java`, `SaveCategoryRequest.java`, `AdminCategoryService.java`, `AdminCategoryController.java` (`GET/POST/PUT/DELETE /api/v1/admin/categories`), cập nhật `UserRepository.java`, `JobRepository.java`, `ApplicationRepository.java`, `CategoryRepository.java`
    - Frontend Admin Workspace (`pages/admin/`): `usersPage.js` (quản lý người dùng, sửa, khóa bằng `reasonModal`, xóa mềm kèm cảnh báo số lượng bản ghi liên quan), `employersPage.js` (KPI xác minh, xác minh/từ chối/hủy xác minh NTD), `moderationPage.js` (pill lọc trạng thái, xem chi tiết tin, Duyệt / Từ chối / Ẩn dùng `reasonModal` / Hiện lại), `categoriesPage.js` (CRUD danh mục động theo 4 nhóm), cập nhật `main.js`
    - Integration Test: `backend/src/test/java/com/jobweb/AdminGovernanceIntegrationTest.java`
  - *Verification:* `mvn test` xanh 100% (33/33 tests pass: chặn `SEEKER` & `EMPLOYER` gọi `/api/v1/admin/**` trả 403, từ chối/ẩn tin thiếu lý do trả 400, kiểm duyệt `APPROVE`/`HIDE`/`UNHIDE` tạo thông báo NTD & ghi đúng `audit_logs` kèm IP, xác minh/khóa/xóa mềm NTD trả cảnh báo `relatedJobsCount` và chặn Admin tự xóa 400, CRUD danh mục tự sinh slug & ghi đủ 6 bản ghi `audit_logs`). `npm run build` xanh 100% (39 modules, 0 lỗi).

- **[Phase 10] 2026-12-03:** Hoàn thiện hệ thống Thống kê Biểu đồ SVG, Xuất báo cáo CSV UTF-8 BOM, Nhật ký Audit Log phân trang và Thùng rác lưu giữ 30 ngày kèm Scheduled Job tự động dọn dẹp (FR10).
  - *Files:*
    - Backend Analytics, Audit Logs & Trash (`modules/admin/`): `AdminStatsResponse.java`, `AdminStatsService.java`, `AdminStatsController.java` (`GET /api/v1/admin/stats` hỗ trợ kỳ `7D/30D/90D/12M/ALL` hoặc `fromDate..toDate` có validate `fromDate <= toDate`, `GET /api/v1/admin/stats/export` xuất CSV chuẩn UTF-8 BOM cho Excel), `AuditLogResponse.java`, `AdminAuditLogService.java`, `AdminAuditLogController.java` (`GET /api/v1/admin/logs` tìm kiếm & phân trang), `TrashItemResponse.java`, `TrashService.java`, `TrashController.java` (`GET /api/v1/trash`, `POST /api/v1/trash/{type}/{id}/restore` kiểm tra ràng buộc khóa ngoại & email/SĐT/username trùng, `DELETE /api/v1/trash/{type}/{id}` xóa vĩnh viễn + dọn file vật lý), `TrashCleanupScheduler.java` (`@Scheduled(cron = "0 0 2 * * *")` dọn rác quá 30 ngày), cập nhật `JobWebApplication.java` (`@EnableScheduling`), `CvRepository.java`, `JobRepository.java`, `UserRepository.java`
    - Frontend Charts & Pages: `frontend/src/components/charts.js` (SVG Grouped Bar Chart & Donut Chart theo bảng màu Slate & Corporate Blue), `frontend/src/pages/admin/statsPage.js` (KPI cards, bộ lọc kỳ/ngày, biểu đồ, Xuất CSV & In PDF), `frontend/src/pages/admin/logsPage.js` (bảng Audit Log có tìm kiếm & phân trang), `frontend/src/pages/admin/trashPage.js` (Thùng rác phân quyền dùng chung cho Seeker/Employer/Admin), cập nhật `main.js`, `portalLayout.js`, `components.css`
    - Integration Test: `backend/src/test/java/com/jobweb/AnalyticsAuditAndTrashIntegrationTest.java`
  - *Verification:* `mvn test` xanh 100% (35/35 tests pass: kiểm thử `fromDate > toDate` trả 400, thống kê KPI & chuỗi 12 tháng, xuất CSV có byte đầu UTF-8 BOM `0xEF 0xBB 0xBF`, tìm kiếm & phân trang Audit Log, Anti-IDOR chặn Seeker B khôi phục CV của Seeker A trả 403, khôi phục CV thành công, dọn rác tự động xóa bản ghi > 30 ngày và Admin xóa vĩnh viễn Job). `npm run build` xanh 100% (43 modules, 0 lỗi).

- **[Phase 11] 2026-12-03:** Hoàn thiện Security & Quality Sweep toàn hệ thống, tinh chỉnh Responsive UI (`375px / 768px / 1440px`) & chế độ In PDF, và đóng gói tài liệu nghiệm thu UAT bàn giao 100%.
  - *Files:*
    - Backend Security Hardening: `SecurityConfig.java` (cấu hình tường minh HTTP Security Headers `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`), `UpdateEmployerCompanyRequest.java` (chặn URL `javascript:`/`data:` trên trường `website`), `AdminStatsService.java` (chống CSV Formula Injection khi xuất báo cáo Excel), chuẩn hóa `referenceUrl` trong `AuthService.java` & `ProfileService.java`
    - Frontend Security, Bug Fix & Responsive Polish: `dom.js` (thêm `safeAssetUrl()`, hỗ trợ số đếm ở `renderSkeleton()`, hỗ trợ `retryAttr` an toàn ở `renderErrorState()`, tự mở `.hidden` ở `showFieldErrors()`), `table.js` (hỗ trợ cả `renderDataTable(config)` lẫn `renderDataTable(containerEl, config)` kèm `pagination.onPageChange`, khắc phục lỗi treo skeleton trên 7 màn hình Admin/ATS), `charts.js` (định dạng nhãn trục X `MM/yy`), `router.js` & `notificationDrawer.js` (chuẩn hóa đường dẫn điều hướng `#/`), `applicationHelpers.js`, `cvsPage.js`, `appsPage.js`, `talentsPage.js` (kiểm tra URL tệp an toàn qua `safeAssetUrl()` và chống tràn/đè card ở `375px`), `cvRenderer.js` & `cv-templates.css` (tách riêng chế độ `body.is-printing-cv` để cả In CV A4 và In PDF Thống kê đều hiển thị đầy đủ), `base.css`, `layouts.css` & `components.css` (bổ sung `.hidden`, `.stat-grid`, `.stat-card-head`, tinh chỉnh toast, drawer & breakpoint `375px`)
    - Security Regression Test & Handover Docs: `backend/src/test/java/com/jobweb/SecuritySweepIntegrationTest.java`, `docs/UAT-Checklist.md` (ánh xạ đầy đủ FR1–FR10 & NFR), hoàn thiện `README.md` (`12/12 Phase — 100%`)
  - *Verification:* Rà soát 21/21 Controller đạt chuẩn `@PreAuthorize` + Anti-IDOR, 0 `TODO/FIXME`, 0 inline HTML handler, 0 `localStorage` DB, 0 emoji trong UI. Kiểm thử trình duyệt trực quan Full-Stack (MySQL 8 + Spring Boot 8080 + Vite 5173) cho Guest, Admin, Employer và Seeker tại 3 mốc `1440px / 768px / 375px`: `0` console error, `0` tràn ngang, DataTable & Biểu đồ SVG & CV A4 & Mobile Drawer hoạt động chuẩn xác. `mvn test` xanh 100% (39/39 tests pass). `npm run build` xanh 100% (43 modules, 0 lỗi).

- **[Phase 12] 2026-12-03:** Hoàn thiện Nền tảng Đa ngôn ngữ `VI / EN` (i18n Engine) toàn hệ thống không dùng `localStorage`, nút chuyển ngôn ngữ cờ SVG trên cả `PortalShell` & `WorkspaceShell`, đồng bộ header `Accept-Language` và xuất CSV song ngữ từ Backend.
  - *Files:*
    - Backend i18n: `LocaleConfig.java` (`AcceptHeaderLocaleResolver` + fallback cookie `jobweb_lang`, mặc định `vi`), `i18n/messages_vi.properties`, `i18n/messages_en.properties`, cập nhật `AdminStatsService.java` (nhãn trạng thái & xuất CSV song ngữ `VI / EN` chuẩn UTF-8 BOM)
    - Frontend i18n Core & Dictionaries: `frontend/src/core/i18n.js` (`getLocale`, `setLocale`, `toggleLocale`, `subscribeLocale`, `t`, `tCategory`, `tRole`, `tJobStatus`, `tAppStatus`, `tVerificationStatus`, `tGender`, lưu qua cookie `jobweb_lang`), `frontend/src/locales/vi.js`, `frontend/src/locales/en.js`
    - UI Switcher & Localization: `icons.js` (`flagIcon('vi' | 'en')` vector SVG, 0 emoji), `layouts.css` (`.lang-switch-btn`, `.lang-flag-svg`), `apiClient.js` (tự động gửi `Accept-Language`), `dom.js`, `modal.js`, `table.js`, `notificationDrawer.js`, `applicationHelpers.js`, `cvRenderer.js`, `jobFormatters.js`, `portalLayout.js`, `workspaceLayout.js`, `main.js`, `homePage.js`, `authModals.js`, `statsPage.js`, `usersPage.js`, `cvsPage.js`, `profilePage.js`
    - Integration Test: `backend/src/test/java/com/jobweb/I18nLocaleIntegrationTest.java`
  - *Verification:* `mvn test` xanh 100% (41/41 tests pass: giữ nguyên 39/39 test cũ ở mặc định `vi` + 2 test mới xác minh `Accept-Language: en` & cookie `jobweb_lang=en` cho `/api/v1/admin/stats` & `/api/v1/admin/stats/export` UTF-8 BOM). `npm run build` xanh 100% (46 modules, 0 lỗi). Quét tĩnh: `0` `localStorage`, `0` inline `onclick`/`onchange`, `0` `TODO/FIXME`.

- **[Phase 13] 2026-12-04:** Hoàn thiện Menu Tài khoản Cấp 2 (2-Level Accordion Dropdown) trên cả `PortalShell` & `WorkspaceShell`, hiển thị avatar/logo thật của người dùng và bổ sung tính năng Chuyển tài khoản & Tạo nhanh CV.
  - *Files:*
    - Backend Auth Avatar: `AuthUserResponse.java` (thêm `avatarUrl`), `AuthService.java` (trả `seekerProfile.avatarUrl` cho Seeker và `employerProfile.logoUrl` cho Employer tại `/login`, `/refresh`, `/me`)
    - Frontend 2-Level Menu: `frontend/src/components/accountMenu.js` (`renderAccountMenu`, `renderMobileAccountMenu`, `bindAccountMenu` hỗ trợ đóng/mở nhóm cấp 2 theo vai trò `SEEKER/EMPLOYER/ADMIN`, badge `Mới`/`New`, Thông báo, Đổi mật khẩu, Chuyển tài khoản, Đăng xuất), `layouts.css` (popover + mũi tên + mobile card)
    - Integration & Sync: `portalLayout.js` (tinh gọn Topbar, thay cụm chip cũ bằng Menu cấp 2), `workspaceLayout.js`, `authModals.js` (`performSwitchAccount`), `cvsPage.js` (hỗ trợ `?action=create` mở ngay form tạo CV), `profilePage.js` & `companyPage.js` (`updateUser({ avatarUrl })`), `vi.js`, `en.js`
    - Integration Test: `backend/src/test/java/com/jobweb/AuthIntegrationTest.java` (`authMeShouldReturnAvatarUrlForSeekerAndLogoUrlForEmployer`)
  - *Verification:* `mvn test` xanh 100% (42/42 tests pass: 41 test cũ + test mới kiểm tra `/api/v1/auth/login` & `/api/v1/auth/me` trả đúng `avatarUrl`/`logoUrl`). `npm run build` xanh 100% (47 modules, 0 lỗi). Quét tĩnh: `0` `localStorage`, `0` inline `onclick`/`onchange`, `0` `TODO/FIXME`.

- **[Phase 14] 2026-12-04:** Hoàn thiện loại bỏ bộ lọc *Cấp bậc* trên giao diện tìm kiếm và nâng cấp 5 bộ lọc (*Địa điểm, Ngành nghề, Hình thức làm việc, Kinh nghiệm, Mức lương*) thành **Combobox thông minh** (vừa nhập tự do vừa chọn từ gợi ý không dấu song ngữ `VI / EN`), đồng thời mở rộng tìm kiếm linh hoạt phía Backend tương thích ngược 100%.
  - *Files:*
    - Backend Search Expansion: `JobSearchRequest.java` (giữ nguyên `level`, `industryId`, `salaryRange`, bổ sung `industry`, `salaryText`), `JobSearchCriteria.java`, `PublicJobService.java` (`parseFlexibleSalaryText` hỗ trợ `"20 - 35"`, `"Trên 29"`, `"under 12"`, `"Từ 20"`), `JobSearchRepository.java` (`LEFT JOIN categories c_ind` + `LOWER(...) LIKE ... ESCAPE '!'`)
    - Frontend Combobox & Portal Filters: `frontend/src/components/combobox.js` (`normalizeForSearch` lọc gợi ý không dấu + điều hướng bàn phím `↑/↓/Enter/Esc` + nút xóa nhanh), `homePage.js` (bỏ `Cấp bậc`, chuyển `.filter-grid-5`), `components.css`, `vi.js`, `en.js`
    - Integration Test: `backend/src/test/java/com/jobweb/PublicJobSearchIntegrationTest.java` (`flexibleComboboxFiltersShouldMatchPartialLocationIndustryAndSalaryTextSafely`)
  - *Verification:* `mvn test` xanh 100% (43/43 tests pass: toàn bộ test cũ kể cả `?level=...` & `salaryRange` validation giữ nguyên xanh + test mới kiểm tra lọc chuỗi ngắn `"Hồ Chí Minh"`, `"Tài chính"`, khoảng lương tự nhập `"20 - 35"`, `"Trên 29"`, `"under 12"` và an toàn SQL Injection). `npm run build` xanh 100% (48 modules, 0 lỗi). Quét tĩnh: `0` `localStorage`, `0` inline `onclick`/`onchange`, `0` `TODO/FIXME`.

- **[Phase 15] 2026-12-04:** Hoàn thiện bổ sung trường **Giới tính (`gender`)** và **Ngày tháng năm sinh (`dob`)** cho chức năng Quản trị viên sửa thông tin Người dùng (`/admin/users`), kèm Flyway migration `V3` và đồng bộ dữ liệu 2 chiều với `seeker_profiles`.
  - *Files:*
    - Database Migration & Entity: `backend/src/main/resources/db/migration/V3__upgrade_v2_user_meta.sql` (thêm `dob`, `gender` vào `users` & backfill từ `seeker_profiles`), `User.java`
    - Backend DTO & 2-Way Sync: `AdminUserResponse.java`, `AdminUpdateUserRequest.java` (`@Past dob`, `@Size(max=20) gender`), `AdminUserService.java` (`normalizeGender`, đồng bộ `users` & `seeker_profiles` khi Admin sửa và fallback đọc từ `seeker_profiles`/`users`), `ProfileService.java` (đồng bộ `dob` & `gender` sang `users` khi Seeker tự cập nhật)
    - Frontend Admin Users & i18n: `frontend/src/pages/admin/usersPage.js` (bổ sung `#au-gender` & `#au-dob` có `max=today` vào modal sửa user, validate ngày sinh trong quá khứ, sửa `err.errors` để hiện lỗi inline từ API, hiển thị giới tính & ngày sinh trên bảng), `vi.js`, `en.js`
    - Integration Test: `backend/src/test/java/com/jobweb/AdminGovernanceIntegrationTest.java` (`adminUpdateUserShouldPersistGenderAndDobForSeekerAndEmployerAndRejectFutureDob`)
  - *Verification:* `mvn test` xanh 100% (44/44 tests pass: Admin cập nhật `gender` & `dob` cho Seeker đồng bộ sang `/api/v1/seeker/profile`, cập nhật cho Employer, chặn ngày sinh tương lai 400 `errors.dob`, chặn giới tính không hợp lệ 400 `errors.gender`, ghi nhận `audit_logs`). `npm run build` xanh 100% (48 modules, 0 lỗi). Quét tĩnh: `0` `localStorage`, `0` inline `onclick`/`onchange`, `0` `TODO/FIXME`.

- **[Phase 16] 2026-12-04:** Hoàn thiện nâng cấp Hệ thống CV trực tuyến & cả 4 mẫu thiết kế A4 (`t0..t3`) bổ sung **Ảnh đại diện (`avatarUrl`)**, **Giới tính (`gender`)** và **Ngày tháng năm sinh (`dob`)**, hỗ trợ tự động điền từ hồ sơ cá nhân và bảo toàn tuyệt đối Snapshot của các đơn ứng tuyển đã nộp.
  - *Files:*
    - Backend CV Avatar & Validation: `CvContent.java` (thêm `avatarUrl` khóa chặt regex `/uploads/...`, `gender`, `dob` `@Past`, giữ constructor 9 tham số tương thích ngược), `CvService.java` (`uploadCvAvatar` lưu vào `cv-avatars/` không xóa ảnh cũ để bảo vệ snapshot, `normalizeGender`), `SeekerCvController.java` (`POST /api/v1/seeker/cvs/avatar`)
    - Frontend CV Builder & 4 Mẫu A4: `frontend/src/pages/seeker/cvsPage.js` (tự điền từ `GET /seeker/profile`, khung preview/gỡ/upload ảnh chân dung ≤ 3MB, chọn Giới tính & Ngày sinh, ảnh thu nhỏ trên thẻ CV), `frontend/src/components/cvRenderer.js` & `frontend/src/styles/cv-templates.css` (hiển thị ảnh chân dung + giới tính + ngày sinh trên cả 4 mẫu `t0..t3` và bản in A4), `frontend/src/pages/employer/talentsPage.js` (ưu tiên hiển thị ảnh chân dung trên CV), `vi.js`, `en.js`
    - Integration Test: `backend/src/test/java/com/jobweb/CvIntegrationTest.java` (`cvAvatarUploadAndMetadataShouldValidateMagicBytesAndPreserveApplicationSnapshot`)
  - *Verification:* `mvn test` xanh 100% (45/45 tests pass: chặn file `.txt` giả mạo `.png` 400 bằng Magic Bytes, chặn `javascript:` URL 400, upload ảnh thật & tạo CV có `avatarUrl`/`gender`/`dob`, giữ nguyên snapshot khi CV gốc đổi ảnh). `npm run build` xanh 100% (48 modules, 0 lỗi). Quét tĩnh: `0` `localStorage`, `0` inline `onclick`/`onchange`, `0` `TODO/FIXME`.

- **[Phase 17] 2026-12-04:** Hoàn thiện tái cấu trúc trang **Thống kê Hệ thống Quản trị viên (`/admin/stats`)** theo kiến trúc `CODE/manage.js` (đưa khối Thống kê tổng quát lên trên, 4 thẻ KPI bấm mở 1 Tab Thống kê Chi tiết riêng) & Nghiệm thu toàn bộ nâng cấp V2.
  - *Files:*
    - Backend Analytics Expansion: `AdminStatsResponse.java` (giữ nguyên toàn bộ trường cũ, bổ sung `activeOpenJobs`, `activeJobRatePercent`, `avgApplicationsPerJob`, `detailedMonthlySeries`, `userRoleBreakdown`), `AdminStatsService.java` (hỗ trợ thêm `THIS_MONTH`, `THIS_QUARTER`, `THIS_YEAR`, `LAST_YEAR`), `messages_vi.properties`, `messages_en.properties`
    - Frontend 2-Mode Analytics: `frontend/src/components/charts.js` (`renderMultiBarChart` động 2–3 chuỗi kèm legend `.sv-lg`), `frontend/src/pages/admin/statsPage.js` (chế độ Tổng quan với dải 3 KPI tiến độ + 2 biểu đồ ở trên & 4 thẻ KPI tương tác ở dưới; chế độ Chi tiết `?tab=users|jobs|applications|conversion` với nút `Quay lại tổng quan`, pill chuyển tab, lọc khoảng thời gian & phân loại dữ liệu), `components.css` (`.sv-*`), `vi.js`, `en.js`
    - Verification & Handover Docs: `AnalyticsAuditAndTrashIntegrationTest.java`, `docs/UAT-Checklist.md` (bổ sung `UAT-V2-01`..`UAT-V2-06`), `README.md` (`18/18 Phase — 100%`)
  - *Verification:* `mvn test` xanh 100% (45/45 tests pass). `npm run build` xanh 100% (48 modules, 0 lỗi). Quét tĩnh: `0` `localStorage`, `0` inline `onclick`/`onchange`, `0` `TODO/FIXME`.

- **[Phase 18] 2026-12-04:** Hoàn thiện lõi Backend **AI Chatbot tìm việc bằng ngôn ngữ tự nhiên** (`modules/chatbot`), tích hợp **Gemini REST API (`gemini-3.5-flash-lite` / `gemini-3.8-flash` / `gemini-2.5-flash-lite`)** với Native Function Calling, Rate Limiting và cơ chế Fallback cục bộ.
  - *Files:*
    - Kế hoạch & Cấu hình: `docs/KE_HOACH_CHATBOT_AI_GEMINI.md`, `backend/src/main/resources/application.yml` (`app.gemini.*`), `backend/src/test/resources/application-test.yml`, `SecurityConfig.java` (mở `POST /api/v1/chatbot/message` `permitAll`), `AppException.java` (`tooManyRequests` 429)
    - Backend Chatbot Module (`modules/chatbot/`): `GeminiProperties.java`, `GeminiClientConfig.java` (`RestClient` timeout), `ChatMessageRequest.java`, `ChatHistoryItem.java`, `ChatAppliedFilters.java`, `ChatReplyResponse.java`, `GeminiApiClient.java`, `HttpGeminiApiClient.java` (REST `generateContent` + auto fallback model), `ChatRateLimiter.java` (chặn spam theo IP/`userId` trả `429`), `CategoryContextCache.java` (cache danh mục 15 phút), `JobWebToolExecutor.java` (4 tool read-only: `search_jobs`, `get_job_detail`, `get_company_profile`, `get_portal_overview` tái sử dụng `PublicJobService`), `LocalFallbackSearchService.java`, `ChatbotService.java`, `ChatbotController.java` (`POST /api/v1/chatbot/message`)
    - Integration Test: `backend/src/test/java/com/jobweb/ChatbotIntegrationTest.java` (6 test với `@MockitoBean GeminiApiClient`)
  - *Verification:* `mvn test` xanh 100% (51/51 tests pass: 45 test cũ + 6 test Phase 18 kiểm chứng Function Calling chỉ trả tin `APPROVED`, không lộ `taxCode` hay tin `HIDDEN`, tự động chuyển `local-fallback` khi Gemini lỗi 503/504, chặn Rate Limit `429`, validate input `400`, và phản hồi song ngữ `VI/EN`). `npm run build` xanh 100% (48 modules, 0 lỗi).

- **[Phase 19] 2026-12-04:** Hoàn thiện giao diện **Floating AI Chatbot Widget** chuẩn Design System Slate & Corporate Blue (`tokens.css`), song ngữ `VI / EN`, hiển thị thẻ việc làm tương tác ngay trong khung chat và đồng bộ bộ lọc tìm kiếm sang Trang chủ.
  - *Files:*
    - Giao diện & Widget mới: `frontend/src/styles/chatbot.css` (FAB cố định góc dưới phải, popover `400×580px` trên Desktop, bottom-sheet toàn màn hình trên Mobile `375px`, tự ẩn trong `@media print`), `frontend/src/components/chatbotWidget.js` (0 `localStorage`, 0 inline event, 0 emoji, XSS-safe Markdown formatter, Quick Prompt Chips, Interactive Job Cards mở trực tiếp `openJobDetailModal`, nút mở bộ lọc trên cổng tìm kiếm)
    - Tích hợp & i18n: `frontend/src/core/icons.js` (thêm SVG `bot`, `sparkles`, `messageSquare`), `frontend/src/locales/vi.js`, `frontend/src/locales/en.js` (namespace `chatbot`), `frontend/src/main.js` (gắn `mountChatbotWidget` toàn ứng dụng), `frontend/src/pages/public/homePage.js` (đọc query params bộ lọc từ hash `#/?keyword=...&location=...&salaryText=...` khi điều hướng từ Chatbot)
    - Tài liệu cấu hình: cập nhật hướng dẫn nhập `GEMINI_API_KEY` tại `README.md` và `requirements.txt`
  - *Verification:* `mvn test` xanh 100% (51/51 tests pass). `npm run build` xanh 100% (50 modules, 0 lỗi). Quét tĩnh: `0` `localStorage`, `0` inline `onclick`/`onchange`, `0` `TODO/FIXME`.

- **[Phase 20] 2026-12-04:** Hoàn thiện lưu trữ **Lịch sử Hội thoại Chatbot bền vững trên MySQL (Flyway `V4`)** có bảo vệ Anti-IDOR và bổ sung **2 công cụ AI cá nhân hóa cho Ứng viên (`SEEKER`)** (*gợi ý việc theo CV mặc định không gửi PII* & *tra cứu trạng thái đơn ứng tuyển*).
  - *Files:*
    - Database Migration: `backend/src/main/resources/db/migration/V4__chatbot_sessions.sql` (2 bảng 3NF `chat_sessions`, `chat_messages` giữ nguyên checksum `V1–V3`)
    - Backend Persistence & Personalization: `ChatRole.java`, `ChatSession.java`, `ChatMessage.java`, `ChatMessageMetadata.java`, `ChatSessionSummaryResponse.java`, `ChatMessageItemResponse.java`, `ChatSessionDetailResponse.java`, `ChatSessionRepository.java`, `ChatMessageRepository.java`, cập nhật `JobWebToolExecutor.java` (`get_my_cv_summary`, `get_my_applications` chỉ cấp cho `SEEKER` và lấy `userId` từ `SecurityContext`, loại bỏ email/SĐT PII), `ChatbotService.java` (lưu phiên + khôi phục ngữ cảnh DB + Anti-IDOR `ownerId == currentUser.id`), `ChatbotController.java` (`GET /sessions`, `GET /sessions/{id}/messages`, `DELETE /sessions/{id}`)
    - Frontend History & Seeker Prompts: cập nhật `chatbotWidget.js` (nút Lịch sử chat, mở lại phiên cũ kèm Job Cards, xóa phiên, tự xóa trạng thái khi đổi tài khoản/đăng xuất, gợi ý nhanh riêng cho Seeker), `chatbot.css`, `vi.js`, `en.js`
    - Integration Tests: mở rộng `ChatbotIntegrationTest.java` (+2 test Anti-IDOR phiên chat & Seeker CV tool không lộ PII / chặn Employer)
  - *Verification:* `mvn test` xanh 100% (53/53 tests pass). `npm run build` xanh 100% (50 modules, 0 lỗi). Quét tĩnh: `0` `localStorage`, `0` inline `onclick`/`onchange`, `0` `TODO/FIXME`.

- **[Phase 21] 2026-12-04:** Hoàn thiện tối ưu tốc độ **SSE Streaming**, **Smart Model Routing (`gemini-3.5-flash-lite` ↔ `gemini-3.8-flash`)**, lá chắn **Prompt-Injection Hardening** và nghiệm thu toàn bộ hệ thống AI Chatbot (`22/22 Phase — 100%`).
  - *Files:*
    - Backend Routing, Guard & Streaming: `ChatModelRouter.java` (định tuyến tự động `flash-lite` cho tra cứu nhanh và `gemini-3.8-flash` cho so sánh/đánh giá CV), `PromptInjectionGuard.java` (chặn prompt injection / exfiltration trước khi tiêu tốn quota Gemini, trả `safety-guard`), cập nhật `ChatbotService.java` (`streamMessage` qua `SseEmitter` phát `status`/`chunk`/`done`), `ChatbotController.java` (`POST /api/v1/chatbot/stream`), `SecurityConfig.java` (mở `/api/v1/chatbot/stream`)
    - Frontend Streaming Reader: cập nhật `chatbotWidget.js` (đọc `ReadableStream` SSE hiển thị từng cụm chữ thời gian thực + tự động fallback sang `/chatbot/message` khi cần)
    - Integration Tests & UAT Docs: mở rộng `ChatbotIntegrationTest.java` (+3 test Smart Model Routing, Prompt-Injection Guard, SSE Stream), cập nhật `docs/UAT-Checklist.md` (`UAT-AI-01`..`UAT-AI-08`), `requirements.txt` và `README.md` (`22/22 Phase — 100%`)
  - *Verification:* `mvn test` xanh 100% (56/56 tests pass). `npm run build` xanh 100% (50 modules, 0 lỗi). Quét tĩnh: `0` `localStorage`, `0` inline `onclick`/`onchange`, `0` `TODO/FIXME`.

- **[Phase 17 bổ sung] 2026-12-23** — Thống kê hệ thống theo ngày tại `#/admin/stats`.
  - Chọn **Nhóm theo → Ngày** để xem biểu đồ từng nhóm 10 ngày và bảng đầy đủ, mới nhất trước. Chế độ tự động dùng ngày cho Hôm nay, 7/30/90 ngày, tháng này, quý này và khoảng tùy chọn. Các kỳ còn lại giữ biểu đồ tháng.
  - API `/api/v1/admin/stats` và `/export` nhận `granularity=DAY` với tối đa 3660 ngày, gồm cả hai ngày biên và các ngày trống. Trạng thái hiện tại được tính theo ngày tạo bản ghi.
  - *Files* — `AdminStatsQuery.java`, `AdminStatsResponse.java`, `AdminStatsController.java`, `AdminStatsService.java`, `statsPage.js`, `components.css`, bản dịch VI/EN và `AnalyticsAuditAndTrashIntegrationTest.java`.
  - *Verification* — `mvn test` đạt 59/59, đối chiếu sáu chỉ số theo tuần, kiểm tra ngày nhuận và CSV. `npm run build` và `npm run build:backend` đạt 50 modules. Đã đóng gói `backend/target/jobweb-daily.jar`. Dịch vụ cổng 8080 vẫn chạy bản trước, chưa kiểm tra giao diện trực tiếp.

- **[Bảo trì CSDL] 2026-12-23** — Flyway V7 đổi tên 13 bảng bằng một lệnh RENAME TABLE. Giữ nguyên cột, dữ liệu, quan hệ, bảng flyway_schema_history và đường dẫn API.
  - *Files* — `V7__rename_tables_vietnamese.sql`, 13 entity, `application.yml`, `JobSearchRepository.java`, `PromptInjectionGuard.java`, `docs/Bao-ve/JobWeb.sql` và `JobWeb.html`.
  - *Verification* — 59/59 bài kiểm thử, frontend 50 modules, đóng gói JAR thành công. Trên MySQL, checksum 13 bảng khớp trước và sau, 17 khóa ngoại, 14 truy vấn chạy thành công. Đã kiểm tra đăng nhập ba vai trò và 10 API đọc trên cổng 8080.
  - *Vận hành* — Dùng JAR được đóng gói từ mã nguồn V7. MySQL trong Docker phân biệt chữ hoa và chữ thường. Khi nâng cấp, dừng bản cũ trước khi khởi động bản mới. Flyway tự áp dụng V7, không chạy lại thủ công.

| Tên cũ | Tên từ V7 |
|---|---|
| `users` | `NGUOIDUNG` |
| `seeker_profiles` | `UNGVIEN` |
| `employer_profiles` | `NHATUYENDUNG` |
| `jobs` | `TINTUYENDUNG` |
| `applications` | `UNGTUYEN` |
| `cvs` | `CV` |
| `saved_jobs` | `VIECLAMDALUU` |
| `notifications` | `THONGBAO` |
| `application_histories` | `LICHSUUNGTUYEN` |
| `categories` | `DANHMUC` |
| `audit_logs` | `NHATKYQUANTRI` |
| `chat_sessions` | `PHIENHOITHOAI` |
| `chat_messages` | `TINNHAN` |

- **[Bảo trì CSDL V8] 2026-12-23** — Đổi tên cột theo báo cáo, giữ nguyên kiểu dữ liệu, quan hệ, tên trường API và giá trị trạng thái. Xem [bảng đối chiếu tên cột](docs/Bao-ve/Ten-cot-V8.md).
  - *Files* — `V8__rename_columns_vietnamese.sql`, các entity, `SavedJobId.java`, `JobSearchCriteria.java`, `JobSearchRepository.java`, `PromptInjectionGuard.java`, `docs/Bao-ve/JobWeb.sql` và `JobWeb.html`.
  - *Verification* — 59/59 bài tự động, frontend 50 modules. Đã kiểm tra checksum của 13 bảng, 17 khóa ngoại, chỉ mục và 12 ràng buộc CHECK. 14 truy vấn SQL thành công, 13 lượt gọi API đọc trả 200 và đăng nhập được cả ba vai trò.
  - *Vận hành* — Sao lưu CSDL và dừng bản cũ trước khi nâng cấp. Dùng JAR được đóng gói từ mã nguồn V8. Để Flyway chạy tự động. Không chạy lại các lệnh ALTER thủ công trên CSDL đã ở V8.

- **[Dữ liệu mẫu V9] 2026-12-23** — Thêm bộ dữ liệu giả lập có tiền tố `[N4-V9]` trong `V9__seed_demo_data.sql`. Kiểm tra bằng [Kiem-tra-V9.sql](docs/Bao-ve/Kiem-tra-V9.sql).
  - *Verification* — 59/59 bài kiểm thử và frontend 50 modules. MySQL mới chạy 9 migration, bản sao V8 chạy 1 migration. Hai lần chạy lại đều không có migration bổ sung.

---

## ⚙️ Yêu cầu Môi trường

- **Java JDK:** 21+
- **Apache Maven:** 3.9+
- **Node.js:** 18+ (khuyến nghị LTS 20+) & npm
- **Docker & Docker Compose:** để khởi chạy MySQL 8.0 và Adminer

---

## 🚀 Hướng dẫn chạy Dự án (3 lệnh)

### Đồng bộ dữ liệu mẫu sau khi lấy mã nguồn

Dừng backend cũ trước khi cập nhật. Từ thư mục gốc kho mã, chạy các lệnh sau trên máy có nhánh main đồng bộ với GitHub. Sao lưu CSDL riêng trước khi nâng cấp. Không xóa volume MySQL.

```powershell
git pull --ff-only origin main
cd demo
docker compose up -d
cd backend
mvn -DskipTests package
java -jar target/jobweb-backend-0.1.0-SNAPSHOT.jar
```

Phải đóng gói lại JAR để có migration mới. Git chỉ chuyển mã nguồn. Khi backend khởi động, Flyway chạy các phiên bản còn thiếu. V9 bổ sung dữ liệu một lần cho tài khoản mẫu `ntdemo` và `uvdemo` của V2. Nếu đã đổi tên, email hoặc xóa tài khoản mẫu, hay có CV trùng tên mẫu, V9 sẽ không ghi đè. Tin trùng tên của ntdemo cũng được bỏ qua.

Đăng nhập admin, chọn **Thống kê → Ngày**, từ **16/11/2026 đến 22/11/2026**. Bộ mẫu có 6 tin, 1 CV, 5 đơn theo ngày (1, 2, 0, 0, 0, 0, 2), 8 dòng lịch sử và 1 tin đã lưu. Có 1 đơn phỏng vấn, 1 đã tuyển, 1 đã rút và 2 đã nộp. Tin thực tập sinh SQL dành cho thao tác nộp mới. Số liệu toàn hệ thống có thể khác nếu máy có thêm dữ liệu. Đối chiếu riêng bộ mẫu bằng [SQL kiểm tra V9](docs/Bao-ve/Kiem-tra-V9.sql).

### 1. Khởi chạy MySQL 8.0 & Adminer
```bash
docker compose up -d
```
- **MySQL 8.0:** `localhost:3306` (`db: jobweb`, `user: jobweb_user`, `pass: jobweb_password`)
- **Adminer:** [http://localhost:8081](http://localhost:8081)

### 2. Khởi chạy Backend (Spring Boot 3 + Flyway V1–V9 + Gemini AI Chatbot)
```powershell
# (Tùy chọn) Nhập GEMINI_API_KEY lấy tại https://aistudio.google.com/apikey để bật Gemini AI
$env:GEMINI_API_KEY="AIzaSy_KEY_CUA_BAN"

cd backend
mvn -DskipTests package
java -jar target/jobweb-backend-0.1.0-SNAPSHOT.jar
```
- **Các cách nhập `GEMINI_API_KEY` khác:**
  - Truyền trực tiếp khi chạy JAR: `java -jar target/jobweb-backend-0.1.0-SNAPSHOT.jar --app.gemini.api-key=AIzaSy_KEY_CUA_BAN`
  - Lưu cố định trên Windows: `setx GEMINI_API_KEY "AIzaSy_KEY_CUA_BAN"` (sau đó mở lại terminal mới).
  - Trong IDE (IntelliJ / VS Code): thêm `GEMINI_API_KEY` vào **Run Configuration → Environment variables** *(không commit key thật vào `application.yml`)*.
  - Nếu chưa cấu hình `GEMINI_API_KEY`, Chatbot vẫn hoạt động bình thường ở chế độ **`local-fallback`** (tự phân tích từ khóa và tra cứu trực tiếp MySQL).
*(Nếu đường dẫn thư mục không chứa ký tự tiếng Việt có dấu, có thể chạy nhanh bằng `cd backend && mvn spring-boot:run`.)*
- **API Base URL:** `http://localhost:8080/api/v1`
- **Health Check:** [http://localhost:8080/api/v1/health](http://localhost:8080/api/v1/health)
- **Swagger UI (OpenAPI 3):** [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)

### 3. Khởi chạy Frontend (Vite Vanilla ES6)
```bash
cd frontend && npm install && npm run dev
```
- **Frontend URL:** [http://localhost:5173](http://localhost:5173)

---

## 👤 Tài khoản Demo (Seed `V2__seed_data.sql`)

| Vai trò | Email | Username | Số điện thoại | Mật khẩu | Ghi chú |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Quản trị viên (Admin)** | `admin@demo.vn` | `admin` | `0900000001` | `123456` | Toàn quyền quản trị, kiểm duyệt, thống kê & thùng rác |
| **Nhà tuyển dụng (Employer)** | `nt@demo.vn` | `ntdemo` | `0900000002` | `123456` | Doanh nghiệp *TechCorp Việt Nam* đã xác minh (`VERIFIED`) |
| **Ứng viên (Seeker)** | `uv@demo.vn` | `uvdemo` | `0900000003` | `123456` | Có sẵn 1 CV mẫu trực tuyến & 1 đơn ứng tuyển mẫu |

---

## 📋 Tài liệu Kiểm thử & Nghiệm thu

- **Checklist UAT đầy đủ (FR1–FR10 & Security):** [docs/UAT-Checklist.md](docs/UAT-Checklist.md)
- **Kiểm thử tự động Backend (39 Integration & E2E Tests):** `cd backend && mvn test`
- **Build Production Frontend:** `cd frontend && npm run build`
