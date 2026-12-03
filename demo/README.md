# JOBWEB — Hệ thống Tìm kiếm & Tuyển dụng Việc làm

## 📊 Tiến độ Bàn giao Dự án (Auto-updated by Agent)

- **Tiến độ tổng thể:** `12/12 Phase (100%)`
- **Phase hiện tại:** `Phase 11 — Security Sweep, Responsive Polish & Nghiệm thu UAT (Hoàn thành bàn giao)`
- **Cập nhật lần cuối:** `2026-12-03 12:52`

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

---

## ⚙️ Yêu cầu Môi trường

- **Java JDK:** 21+
- **Apache Maven:** 3.9+
- **Node.js:** 18+ (khuyến nghị LTS 20+) & npm
- **Docker & Docker Compose:** để khởi chạy MySQL 8.0 và Adminer

---

## 🚀 Hướng dẫn chạy Dự án (3 lệnh)

### 1. Khởi chạy MySQL 8.0 & Adminer
```bash
docker compose up -d
```
- **MySQL 8.0:** `localhost:3306` (`db: jobweb`, `user: jobweb_user`, `pass: jobweb_password`)
- **Adminer:** [http://localhost:8081](http://localhost:8081)

### 2. Khởi chạy Backend (Spring Boot 3 + Flyway V1–V2)
```bash
cd backend && mvn -DskipTests package && java -jar target/jobweb-backend-0.1.0-SNAPSHOT.jar
```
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
