# JOBWEB — MASTER CODEBASE BLUEPRINT & AI AGENT EXECUTION GUIDE (12-PHASE PRODUCTION)

> **Tài liệu nguồn duy nhất (Single Source of Truth)** để điều khiển AI Agent (Cursor, Windsurf, Cline, Claude Code, Antigravity...) thiết kế lại và xây dựng hoàn chỉnh hệ thống **Website hỗ trợ tìm kiếm và tuyển dụng việc làm (JobWeb)** từ con số 0 đến khi nghiệm thu bàn giao.
> **Triết lý triển khai:** Chia nhỏ thành **12 Vertical Slices (Phase 0 – Phase 11)**. Mỗi phase tập trung 1 mục tiêu duy nhất (6–10 file), hoàn thiện trọn vẹn từ Database -> Backend -> Frontend -> Automated Test -> Cập nhật tiến độ `README.md`.
> **Kế thừa giao diện:** Chỉ giữ lại duy nhất chủ đề **Slate & Corporate Blue** (`#1d4ed8`, `#f8fafc`, `#0f172a`, `Plus Jakarta Sans` + `Inter`). Toàn bộ kiến trúc, CSDL, API, State Machine và Codebase được xây dựng mới chuẩn Production.

---

## PHẦN 1: SYSTEM RULES CHO AI AGENT (Đặt vào `AGENTS.md`)

```markdown
# ROLE: PRINCIPAL FULL-STACK ENGINEER & SENIOR VIBECODER
Bạn chịu trách nhiệm xây dựng hệ thống **JobWeb** chuẩn Production theo đúng Blueprint này.

## 1. LUẬT BẤT BIẾN (NON-NEGOTIABLE GUARDRAILS)
1. **Zero Prototype Legacy:** TUYỆT ĐỐI không dùng `localStorage` làm DB, không dùng biến toàn cục (`D`, `S`, `V`), không dùng inline HTML event (`onclick`, `onchange`). Mọi sự kiện gắn qua `addEventListener` hoặc Event Delegation.
2. **No Stubs / No Placeholders:** Cấm để lại `// TODO`, `// implement later`, hàm rỗng hoặc mock data ở UI khi API của phase đó đã được xây dựng.
3. **Strict Phase Scope:** Chỉ thực hiện đúng phạm vi của Phase được giao. Không nhảy cóc, không sửa phá vỡ code của Phase trước.
4. **Self-Healing Verification Loop:** Sau khi code xong mỗi Phase, BẮT BUỘC tự chạy `mvn test` và `npm run build`. Nếu có lỗi biên dịch hoặc test fail, tự đọc stacktrace, tìm root cause và sửa cho đến khi xanh 100% rồi mới báo cáo.
5. **Security & Anti-IDOR by Default:**
   - Controller chỉ nhận `@Valid DTO`, gọi Service và trả `ApiResponse<T>`. Cấm viết logic nghiệp vụ trong Controller.
   - MỌI thao tác đọc/sửa/xóa tài nguyên cá nhân (CV, Job, Company, Application) PHẢI kiểm tra `ownerId == currentUser.id` tại tầng Service.
   - Mọi chuỗi người dùng nhập khi render ra DOM phải được escape XSS (`esc()` hoặc `textContent`).
6. **Mandatory README Handover Sync:** Sau khi vượt qua Verification Gate của MỖI Phase, BẮT BUỘC cập nhật bảng tiến độ và Nhật ký bàn giao trong `README.md` theo đúng mẫu tại Phần 1.1 trước khi kết thúc lượt trả lời.
7. **Design System Lock:** Chỉ dùng Design Tokens trong `frontend/src/styles/tokens.css` (Slate & Corporate Blue). Không cài thêm Bootstrap/Tailwind.
```

### 1.1. Quy ước cập nhật tiến độ bàn giao trong `README.md`

Agent **BẮT BUỘC** duy trì bảng tiến độ này ở đầu `README.md` và cập nhật ngay sau khi hoàn thành mỗi Phase:

- **Ký hiệu trạng thái:** `⬜ Chưa thực hiện` | `🔄 Đang thực hiện` | `✅ Hoàn thành` | `⚠️ Cần kiểm tra`
- **Tỷ lệ tiến độ:** Mỗi Phase hoàn thành cộng thêm ~8.3% (`1/12 = 8%`, `2/12 = 17%`, ..., `12/12 = 100%`).

```markdown
## 📊 Tiến độ Bàn giao Dự án (Auto-updated by Agent)

- **Tiến độ tổng thể:** `X/12 Phase (XX%)`
- **Phase hiện tại:** `Phase X — Tên Phase`
- **Cập nhật lần cuối:** `YYYY-MM-DD HH:mm`

| Phase | Phạm vi bàn giao (Vertical Slice) | Trạng thái | Build / Test Gate | Ngày xong |
| :--- | :--- | :---: | :---: | :---: |
| **Phase 0** | Hạ tầng Docker MySQL, Lõi Spring Boot, Flyway V1–V2 | ⬜ | — | — |
| **Phase 1** | Design System (Slate & Blue), UI Kit & 2 Layout Shell | ⬜ | — | — |
| **Phase 2** | Xác thực, JWT, RBAC & Chống Brute-force (FR1.1–1.2) | ⬜ | — | — |
| **Phase 3** | Hồ sơ Cá nhân, Doanh nghiệp & StorageService (FR1.3, FR6.1) | ⬜ | — | — |
| **Phase 4** | Cổng Tìm kiếm, Lọc 6 tiêu chí & Chi tiết Việc làm (FR3) | ⬜ | — | — |
| **Phase 5** | Hệ thống CV 4 mẫu in A4 & Upload PDF/DOCX (FR2) | ⬜ | — | — |
| **Phase 6** | Việc làm đã lưu & Luồng Ứng tuyển Snapshot (FR4, FR5.1) | ⬜ | — | — |
| **Phase 7** | Vòng đời Tin tuyển dụng của NTD (FR6.2–6.4) | ⬜ | — | — |
| **Phase 8** | ATS Xử lý Ứng viên, Timeline, Kho CV & Thông báo (FR5.2, FR7) | ⬜ | — | — |
| **Phase 9** | Quản trị Người dùng, NTD, Kiểm duyệt & Danh mục (FR8, FR9) | ⬜ | — | — |
| **Phase 10** | Thống kê Biểu đồ, Xuất CSV, Audit Log & Thùng rác 30 ngày (FR10) | ⬜ | — | — |
| **Phase 11** | Security Sweep, Responsive Polish & Nghiệm thu UAT | ⬜ | — | — |

### 📝 Nhật ký Bàn giao theo Bước (Handover Log)
- **[Phase X] YYYY-MM-DD:** Tóm tắt tính năng đã hoàn thiện.
  - *Files:* Liệt kê nhóm file chính đã tạo/sửa.
  - *Verification:* Kết quả `mvn test`, `npm run build` và các edge cases đã test xanh.
```

---

## PHẦN 2: DESIGN SYSTEM LOCK (SLATE & CORPORATE BLUE)

Khóa cứng trong `frontend/src/styles/tokens.css`:

```css
:root {
  /* Surfaces */
  --bg: #f8fafc;
  --sf: #ffffff;
  --sf-sub: #f1f5f9;

  /* Typography Colors */
  --tx: #0f172a;
  --tx2: #334155;
  --mu: #64748b;

  /* Brand (Corporate Blue) */
  --pr: #1d4ed8;
  --pr-hover: #1e40af;
  --pr-light: #eff6ff;
  --pr-border: #bfdbfe;

  /* Semantic */
  --green: #059669;
  --green-bg: #ecfdf5;
  --amber: #d97706;
  --amber-bg: #fffbeb;
  --red: #dc2626;
  --red-bg: #fef2f2;

  /* Borders, Radius & Elevation */
  --bd: #e2e8f0;
  --bd-strong: #cbd5e1;
  --radius-card: 10px;
  --radius-ctrl: 8px;
  --shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.04);
  --shadow: 0 4px 12px rgba(15, 23, 42, 0.06);
  --shadow-lg: 0 20px 25px -5px rgba(15, 23, 42, 0.12);

  /* Fonts */
  --font-head: "Plus Jakarta Sans", sans-serif;
  --font-body: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
}
```

**Tiêu chuẩn UI/UX bắt buộc trên mọi màn hình:**
- **2 Layout Shell:** `PortalShell` (Topbar cho Guest & Seeker) và `WorkspaceShell` (Sidebar 240px + Topbar cho Employer & Admin, chuyển Drawer mượt trên Mobile `< 768px`).
- **Đầy đủ 4 trạng thái UI:** Loading Skeleton, Empty State (có CTA), Error State (có nút thử lại), và Inline Form Validation + Disable nút Submit khi đang gửi.
- **Icon:** Dùng SVG line icon đồng bộ (`stroke-width: 1.85`), tuyệt đối không dùng Emoji trong giao diện ứng dụng.

---

## PHẦN 3: KIẾN TRÚC MONOREPO & CƠ SỞ DỮ LIỆU 3NF

### 3.1. Cấu trúc thư mục chuẩn

```text
jobweb/
├── AGENTS.md                                  # Luật điều khiển Agent
├── docker-compose.yml                         # MySQL 8.0 + Adminer
├── README.md                                  # Tiến độ bàn giao (auto-update) + Hướng dẫn chạy
├── docs/
│   └── UAT-Checklist.md                       # Kịch bản nghiệm thu FR1-FR10
│
├── backend/                                   # Java 21 + Spring Boot 3.x + Maven
│   ├── pom.xml
│   └── src/
│       ├── main/java/com/jobweb/
│       │   ├── JobWebApplication.java
│       │   ├── config/                        # SecurityConfig, CorsConfig, OpenApiConfig, StorageConfig
│       │   ├── common/                        # ApiResponse, PageMeta, AppException, GlobalExceptionHandler
│       │   ├── security/                      # JwtProvider, JwtAuthFilter, UserPrincipal
│       │   └── modules/
│       │       ├── auth/                      # Register, Login, Refresh, Logout, Password
│       │       ├── user/                      # User, SeekerProfile, EmployerProfile, Category
│       │       ├── cv/                        # Online CV (4 templates) + Upload PDF/DOCX
│       │       ├── job/                       # Public Search/Filter, Employer CRUD, SavedJob
│       │       ├── application/               # Apply (Snapshot), Timeline, Interview, Withdraw
│       │       ├── notification/              # In-app Notifications
│       │       ├── admin/                     # User/Emp Mgmt, Moderation, Stats, AuditLog, Trash
│       │       └── storage/                   # StorageService (Magic-byte check + cleanup)
│       ├── main/resources/
│       │   ├── application.yml
│       │   └── db/migration/
│       │       ├── V1__init_schema.sql        # 11 bảng 3NF + Full-Text & Composite Indexes
│       │       └── V2__seed_data.sql          # 3 tài khoản demo + danh mục + dữ liệu mẫu
│       └── test/java/com/jobweb/              # MockMvc Integration Tests theo từng Phase
│
└── frontend/                                  # Vite + Vanilla ES6 Modules + CSS3
    ├── index.html
    ├── package.json
    └── src/
        ├── main.js
        ├── styles/                            # tokens.css, base.css, layouts.css, components.css, cv-templates.css
        ├── core/                              # apiClient.js, authStore.js, router.js, dom.js, icons.js, validators.js
        ├── components/                        # modal.js, toast.js, table.js, pagination.js, cvRenderer.js, charts.js
        ├── layouts/                           # portalLayout.js, workspaceLayout.js
        └── pages/
            ├── public/                        # homePage.js, jobDetailModal.js, companyModal.js
            ├── auth/                          # authModals.js
            ├── seeker/                        # profilePage.js, cvsPage.js, savedPage.js, appsPage.js
            ├── employer/                      # companyPage.js, myJobsPage.js, candidatesPage.js, talentsPage.js
            └── admin/                         # usersPage.js, employersPage.js, moderationPage.js, categoriesPage.js, statsPage.js, logsPage.js, trashPage.js
```

### 3.2. Thiết kế 11 bảng MySQL 8.0 (`V1__init_schema.sql`)

| Bảng | Cột trọng yếu & Ràng buộc |
| :--- | :--- |
| `users` | `id`, `username (UNIQUE, 50)`, `email (UNIQUE, 120)`, `phone (UNIQUE, 15)`, `password_hash (100)`, `role (SEEKER/EMPLOYER/ADMIN)`, `status (ACTIVE/LOCKED)`, `failed_attempts`, `lock_until`, `deleted_at`, `created_at` |
| `seeker_profiles` | `user_id (PK, FK)`, `full_name`, `dob`, `gender`, `address`, `avatar_url`, `education_summary`, `experience_summary` |
| `employer_profiles` | `user_id (PK, FK)`, `company_name`, `tax_code (UNIQUE, 20)`, `representative`, `industry_id (FK)`, `company_size`, `contact_email`, `contact_phone`, `address`, `website`, `logo_url`, `description`, `verification_status (PENDING/VERIFIED/REJECTED)` |
| `categories` | `id`, `type (INDUSTRY/LOCATION/WORK_TYPE/LEVEL)`, `name`, `slug (UNIQUE)`, `is_active` |
| `cvs` | `id`, `seeker_id (FK)`, `title`, `cv_type (ONLINE/UPLOAD)`, `template_code (t0..t3)`, `content_json (JSON)`, `file_url`, `file_name`, `is_default`, `is_public`, `deleted_at`, `updated_at` |
| `jobs` | `id`, `employer_id (FK)`, `industry_id (FK)`, `title`, `location`, `work_type`, `level`, `experience_req`, `quantity`, `salary_min (DECIMAL)`, `salary_max (DECIMAL)`, `description`, `requirements`, `benefits`, `deadline (DATE)`, `status (DRAFT/PENDING/APPROVED/REJECTED/HIDDEN/CLOSED)`, `moderation_reason`, `view_count`, `deleted_at`, `created_at`. **Bắt buộc:** `FULLTEXT(title, description, requirements)` + `INDEX(status, deadline, location, industry_id)` |
| `saved_jobs` | `seeker_id (FK)`, `job_id (FK)`, `saved_at` — Composite PK `(seeker_id, job_id)` |
| `applications` | `id`, `job_id (FK)`, `seeker_id (FK)`, `cv_id (FK)`, `cv_snapshot_json (JSON)`, `cover_letter`, `status (SUBMITTED/REVIEWING/ACCEPTED/INTERVIEW/REJECTED/WITHDRAWN)`, `employer_feedback`, `interview_time`, `interview_location`, `created_at`, `updated_at` |
| `application_histories` | `id`, `application_id (FK)`, `actor_id (FK)`, `from_status`, `to_status`, `note`, `created_at` |
| `notifications` | `id`, `user_id (FK)`, `type`, `title`, `content`, `reference_url`, `is_read`, `created_at` |
| `audit_logs` | `id`, `actor_id (FK)`, `action`, `target_type`, `target_id`, `reason`, `ip_address`, `created_at` |

---

## PHẦN 4: 12 PROMPT ĐIỀU KHIỂN AGENT TỪNG BƯỚC (PHASE 0 -> PHASE 11)

> **Cách dùng:** Copy và gửi **lần lượt từng Prompt** dưới đây cho AI Agent. Chỉ chuyển sang Phase tiếp theo khi Agent đã vượt qua **Verification Gate** và đã cập nhật bảng tiến độ trong `README.md`.

### PHASE 0 — Hạ tầng Docker, Lõi Backend & Flyway Migration
```text
Đọc kỹ `jobweb_master_agent_blueprint.md`. Thực hiện **PHASE 0 (Backend Foundation & Database)**:

1. Tạo `AGENTS.md` (theo Phần 1) và `docker-compose.yml` chạy MySQL 8.0 (`utf8mb4_unicode_ci`) có healthcheck + Adminer.
2. Khởi tạo `backend/` (Java 21, Spring Boot 3.x, Maven):
   - `pom.xml`: Spring Web, Security, Data JPA, MySQL Connector, Flyway, Validation, JJWT, Springdoc OpenAPI.
   - `application.yml`: cấu hình datasource, Flyway, JWT secret, upload dir, logging.
   - `common/`: `ApiResponse<T>`, `PageMeta`, `AppException`, `GlobalExceptionHandler` (xử lý chuẩn 400/401/403/404/409/423/500).
   - `config/OpenApiConfig.java`, `config/CorsConfig.java`.
   - `V1__init_schema.sql`: đủ 11 bảng 3NF, khóa ngoại, UNIQUE constraints, FULLTEXT index và Composite index.
   - `V2__seed_data.sql`: danh mục mẫu (ngành nghề, địa điểm, hình thức, cấp bậc), 3 tài khoản demo (`admin@demo.vn`, `nt@demo.vn`, `uv@demo.vn` — mật khẩu BCrypt `123456`), 6 tin tuyển dụng đủ các trạng thái, 1 CV mẫu, 1 hồ sơ ứng tuyển mẫu.
   - Endpoint `GET /api/v1/health` trả `ApiResponse.ok("UP")`.
3. Khởi tạo `README.md` có bảng **Tiến độ Bàn giao Dự án (12 Phase)** và **Nhật ký Bàn giao** theo đúng mẫu Phần 1.1.

VERIFICATION GATE 0:
- Chạy `mvn clean compile` không lỗi.
- Khởi chạy backend xác nhận Flyway migrate thành công V1 & V2, `/api/v1/health` trả 200 OK, Swagger UI truy cập được.
- Cập nhật `README.md`: Phase 0 -> `✅ Hoàn thành` (`1/12 Phase — 8%`) + ghi Nhật ký Bàn giao.
```

### PHASE 1 — Design System (Slate & Blue), UI Kit & 2 Layout Shell
```text
Gate 0 đã đạt. Thực hiện **PHASE 1 (Frontend Architecture, Design System & UI Kit)**:

1. Khởi tạo `frontend/` (Vite + Vanilla ES6 Modules, không dùng framework CSS ngoài).
2. Xây dựng bộ CSS khóa chuẩn Slate & Corporate Blue:
   - `styles/tokens.css` (đúng 100% biến màu & font tại Phần 2).
   - `styles/base.css`, `styles/layouts.css`, `styles/components.css`.
3. Xây dựng Core Modules (`src/core/`):
   - `dom.js`: `esc()`, `$()`, `$$()`, `delegate()`, `renderSkeleton()`, `renderEmptyState()`.
   - `icons.js`: bộ SVG line icons đồng bộ (không dùng emoji).
   - `apiClient.js`: fetch wrapper tự gắn Bearer Token, tự gọi `/auth/refresh` khi gặp 401, chuẩn hóa lỗi trả về.
   - `authStore.js` và `router.js` (hỗ trợ Route Guard theo Role: `GUEST`, `SEEKER`, `EMPLOYER`, `ADMIN`).
4. Xây dựng UI Kit (`src/components/`) & 2 Layout Shell (`src/layouts/`):
   - `modal.js` (`AppModal`, `ConfirmDialog`, `ReasonModal` bắt buộc nhập lý do, hỗ trợ phím ESC), `toast.js`, `table.js` (Enterprise DataTable + Pagination).
   - `portalLayout.js` (Topbar cho Guest/Seeker) và `workspaceLayout.js` (Sidebar 240px + Topbar cho Employer/Admin, thu gọn thành Drawer trên mobile 375px).

VERIFICATION GATE 1:
- Chạy `npm run build` xanh 100%, không lỗi console.
- Kiểm tra hiển thị 2 Layout Shell ở 3 mốc 1440px, 768px, 375px.
- Cập nhật `README.md`: Phase 1 -> `✅ Hoàn thành` (`2/12 Phase — 17%`) + ghi Nhật ký Bàn giao.
```

### PHASE 2 — Xác thực, JWT, RBAC & Chống Brute-force (FR1.1 – FR1.2)
```text
Gate 1 đã đạt. Thực hiện **PHASE 2 (Authentication, JWT & Security)**:

1. Backend (`modules/auth/` & `security/`):
   - `JwtProvider` (Access Token 15 phút, Refresh Token HttpOnly Cookie 7 ngày), `JwtAuthFilter`, `SecurityConfig` với `@EnableMethodSecurity`.
   - `POST /api/v1/auth/register`: chọn vai trò Ứng viên/NTD, validate email/SĐT/username/MST không trùng, hash BCrypt (strength 12), tự tạo `seeker_profiles` hoặc `employer_profiles` (`PENDING` nếu là NTD) + gửi thông báo chào mừng.
   - `POST /api/v1/auth/login`: hỗ trợ đăng nhập bằng Email, SĐT hoặc Username; đếm `failed_attempts`, sai 5 lần liên tiếp khóa `lock_until = NOW() + 15 phút` (trả HTTP 423); chặn tài khoản `LOCKED`.
   - `POST /api/v1/auth/refresh`, `POST /api/v1/auth/logout`, `PUT /api/v1/auth/password`.
2. Frontend (`pages/auth/authModals.js`):
   - Modal Đăng nhập (có checkbox Ghi nhớ đăng nhập), Modal Đăng ký (tự đổi nhãn trường & hiện ô Mã số thuế khi chọn Nhà tuyển dụng), Modal Đổi mật khẩu.
   - Nối đầy đủ với `authStore.js` và tự động điều hướng đúng Layout Shell sau khi đăng nhập.
3. Integration Test (`AuthIntegrationTest`): test đăng ký trùng (409), đăng nhập thành công bằng username/email/SĐT, nhập sai 5 lần bị khóa (423), đổi mật khẩu sai mật khẩu cũ (400).

VERIFICATION GATE 2:
- `mvn test` và `npm run build` xanh 100%.
- Cập nhật `README.md`: Phase 2 -> `✅ Hoàn thành` (`3/12 Phase — 25%`) + ghi Nhật ký Bàn giao.
```

### PHASE 3 — Hồ sơ Cá nhân, Doanh nghiệp & StorageService (FR1.3, FR6.1)
```text
Gate 2 đã đạt. Thực hiện **PHASE 3 (Profiles & Secure File Storage)**:

1. Backend (`modules/storage/` & `modules/user/`):
   - `LocalStorageService`: lưu ảnh đại diện/logo an toàn, đổi tên file bằng UUID, kiểm tra cả MIME type, kích thước (≤ 3MB) và **Magic Bytes** (JPG/PNG/WebP), tự động xóa file cũ khi thay ảnh mới.
   - `GET/PUT /api/v1/seeker/profile` (kiểm tra trùng email/SĐT với user khác).
   - `GET/PUT /api/v1/employer/company`: kiểm tra trùng `tax_code`; nếu NTD thay đổi `tax_code`, tự động reset `verification_status = PENDING` và tạo thông báo cho toàn bộ Admin.
2. Frontend:
   - `pages/seeker/profilePage.js`: hiển thị & chỉnh sửa thông tin cá nhân, preview ảnh đại diện trước khi lưu, nút mở Đổi mật khẩu.
   - `pages/employer/companyPage.js`: hiển thị & chỉnh sửa hồ sơ doanh nghiệp, badge trạng thái xác minh (`Chờ duyệt` / `Đã xác minh`), cảnh báo khi chưa xác minh.
3. Integration Test: test cập nhật profile, đổi MST tự reset `PENDING`, upload file `.txt` đổi đuôi `.png` bị chặn bởi Magic Bytes (400).

VERIFICATION GATE 3:
- `mvn test` và `npm run build` xanh 100%.
- Cập nhật `README.md`: Phase 3 -> `✅ Hoàn thành` (`4/12 Phase — 33%`) + ghi Nhật ký Bàn giao.
```

### PHASE 4 — Cổng Tìm kiếm, Lọc 6 Tiêu chí & Chi tiết Việc làm (FR3)
```text
Gate 3 đã đạt. Thực hiện **PHASE 4 (Public Job Portal & Search Engine)**:

1. Backend (`modules/job/` — Public):
   - `GET /api/v1/jobs`: chỉ trả tin `APPROVED` của NTD không bị `LOCKED`. Hỗ trợ Full-Text search từ khóa + lọc 6 tiêu chí (`location`, `industryId`, `workType`, `experienceReq`, `salaryRange`, `level`) + sắp xếp (`newest`, `salary_desc`, `salary_asc`, `deadline`) + phân trang (`page`, `size`).
   - `GET /api/v1/jobs/{id}`: trả chi tiết công việc + thông tin công ty, tăng `view_count` (không tăng nếu là chủ tin hoặc Admin).
   - `GET /api/v1/companies/{id}`: hồ sơ công khai doanh nghiệp + danh sách tin đang mở.
   - `GET /api/v1/categories`: trả danh mục đang active để đổ vào bộ lọc.
2. Frontend (`pages/public/`):
   - `homePage.js`: Hero banner (số liệu thật), thanh tìm kiếm + 6 bộ lọc + nút Đặt lại bộ lọc, lưới Job Card chuẩn Slate & Corporate Blue, thanh phân trang.
   - `jobDetailModal.js`: hiển thị đầy đủ mô tả, yêu cầu, quyền lợi, hạn nộp (badge `Đã hết hạn` nếu quá hạn), nút Chia sẻ (copy link).
   - `companyModal.js`: xem hồ sơ công ty và các vị trí đang tuyển.
3. Integration Test: test tìm kiếm kết hợp nhiều bộ lọc, tin `PENDING/HIDDEN/DRAFT` không lọt ra API public.

VERIFICATION GATE 4:
- `mvn test` và `npm run build` xanh 100%.
- Cập nhật `README.md`: Phase 4 -> `✅ Hoàn thành` (`5/12 Phase — 42%`) + ghi Nhật ký Bàn giao.
```

### PHASE 5 — Hệ thống CV 4 Mẫu In A4 & Upload PDF/DOCX (FR2)
```text
Gate 4 đã đạt. Thực hiện **PHASE 5 (CV Engine — Online Templates & File Upload)**:

1. Backend (`modules/cv/`):
   - `GET/POST/PUT /api/v1/seeker/cvs`: tạo/sửa CV trực tuyến (`content_json` gồm mục tiêu, học vấn, kinh nghiệm, kỹ năng kèm %, chọn mẫu `t0..t3`).
   - `POST /api/v1/seeker/cvs/upload`: tải lên file PDF/DOC/DOCX (≤ 5MB, kiểm tra Magic Bytes).
   - `PATCH /api/v1/seeker/cvs/{id}/settings`: thay thế file đính kèm (xóa file cũ trên ổ đĩa), bật/tắt `is_default` (chỉ 1 CV mặc định/ứng viên) và `is_public` (cho NTD tìm kiếm).
   - `DELETE /api/v1/seeker/cvs/{id}`: xóa mềm vào Thùng rác (`deleted_at`); **BẮT BUỘC CHẶN XÓA (400)** nếu CV đang gắn với đơn ứng tuyển ở trạng thái `SUBMITTED/REVIEWING/ACCEPTED/INTERVIEW`.
2. Frontend:
   - `pages/seeker/cvsPage.js`: danh sách CV phân biệt rõ badge `CV trực tuyến` / `File tải lên`, `Mặc định`, `Đang tìm việc`.
   - `components/cvRenderer.js` & `styles/cv-templates.css`: xem trước 4 mẫu CV (`Cơ bản`, `Rực rỡ`, `Thiên nhiên`, `Thanh lịch`), đổi mẫu trực tiếp khi preview và nút **In / Xuất PDF** chuẩn A4 (`@media print` ẩn toàn bộ header/sidebar/footer).
3. Integration Test: chống IDOR khi User B sửa/xóa CV của User A (403), chặn xóa CV đang gắn đơn (400), upload file giả mạo bị từ chối (400).

VERIFICATION GATE 5:
- `mvn test` và `npm run build` xanh 100%.
- Cập nhật `README.md`: Phase 5 -> `✅ Hoàn thành` (`6/12 Phase — 50%`) + ghi Nhật ký Bàn giao.
```

### PHASE 6 — Việc làm Đã lưu & Luồng Ứng tuyển Snapshot (FR4, FR5.1)
```text
Gate 5 đã đạt. Thực hiện **PHASE 6 (Saved Jobs & Application Submission)**:

1. Backend (`modules/job/` & `modules/application/`):
   - Saved Jobs (`SEEKER`): `GET /api/v1/seeker/saved-jobs` (sắp xếp `saved_at DESC`, gắn cờ `expired`), `POST /DELETE /api/v1/seeker/saved-jobs/{jobId}`.
   - Apply (`SEEKER`): `POST /api/v1/applications`:
     * Chặn nộp nếu tin không ở trạng thái `APPROVED` hoặc đã quá hạn `deadline`.
     * Chặn nộp trùng (nếu đã có đơn `status <> WITHDRAWN` cho cùng `job_id`).
     * Hỗ trợ chọn CV có sẵn hoặc upload file CV mới ngay trong form ứng tuyển.
     * **Đóng băng dữ liệu:** chụp toàn bộ thông tin CV vào `cv_snapshot_json`.
     * Tạo bản ghi đầu tiên trong `application_histories` (`SUBMITTED`) và bắn `notifications` cho NTD.
2. Frontend:
   - Nút Lưu/Bỏ lưu realtime trên Job Card & Job Detail Modal.
   - `pages/seeker/savedPage.js`: danh sách việc đã lưu có ô lọc nhanh, vô hiệu hóa nút Ứng tuyển nếu tin đã hết hạn.
   - Modal Ứng tuyển: cho phép chọn CV sẵn có (mặc định ưu tiên lên đầu) hoặc tải file mới + nhập thư giới thiệu.
3. Integration Test: test nộp trùng bị chặn (409), nộp vào tin hết hạn bị chặn (400), xác minh `cv_snapshot_json` được lưu độc lập.

VERIFICATION GATE 6:
- `mvn test` và `npm run build` xanh 100%.
- Cập nhật `README.md`: Phase 6 -> `✅ Hoàn thành` (`7/12 Phase — 58%`) + ghi Nhật ký Bàn giao.
```

### PHASE 7 — Vòng đời Tin tuyển dụng của Nhà tuyển dụng (FR6.2 – FR6.4)
```text
Gate 6 đã đạt. Thực hiện **PHASE 7 (Employer Job Lifecycle)**:

1. Backend (`modules/job/` — Employer):
   - `GET /api/v1/employer/jobs`: danh sách tin của chính NTD kèm số lượt xem (`view_count`) và số hồ sơ đã nộp (`application_count`).
   - `POST /api/v1/employer/jobs`: hỗ trợ lưu `DRAFT` hoặc gửi duyệt `PENDING`. Chặn tạo tin nếu `verification_status != VERIFIED` hoặc tài khoản `LOCKED`. Validate `salaryMin > 0`, `salaryMax >= salaryMin`, `quantity > 0`, `deadline >= TODAY`.
   - `PUT /api/v1/employer/jobs/{id}`: kiểm tra ownership; nếu tin đang `APPROVED` mà sửa nội dung -> tự động đưa về `PENDING` và thông báo Admin duyệt lại.
   - `PATCH /api/v1/employer/jobs/{id}/close`: đóng tin thủ công.
   - `DELETE /api/v1/employer/jobs/{id}`: **nếu tin đã có hồ sơ ứng tuyển**, tự động chuyển sang `CLOSED` thay vì xóa để bảo toàn dữ liệu; nếu chưa có hồ sơ -> xóa mềm vào Thùng rác.
2. Frontend (`pages/employer/myJobsPage.js`):
   - Bảng quản lý tin trong `WorkspaceShell` có ô tìm kiếm, badge trạng thái, hiển thị lý do từ chối/ẩn (nếu có), nút Lưu nháp / Gửi duyệt / Sửa / Đóng tin / Xóa.
3. Integration Test: test NTD chưa xác minh bị chặn đăng tin (403), sửa tin đã duyệt tự về `PENDING`, xóa tin có hồ sơ tự chuyển `CLOSED`.

VERIFICATION GATE 7:
- `mvn test` và `npm run build` xanh 100%.
- Cập nhật `README.md`: Phase 7 -> `✅ Hoàn thành` (`8/12 Phase — 67%`) + ghi Nhật ký Bàn giao.
```

### PHASE 8 — ATS Xử lý Ứng viên, Timeline, Kho CV & Thông báo (FR5.2, FR7)
```text
Gate 7 đã đạt. Thực hiện **PHASE 8 (ATS Candidate Processing, Timeline & Notifications)**:

1. Backend (`modules/application/` & `modules/notification/`):
   - Seeker: `GET /api/v1/seeker/applications` (lọc theo trạng thái), `GET /api/v1/seeker/applications/{id}` (kèm `application_histories`, lịch phỏng vấn, phản hồi NTD; vẫn hiển thị an toàn nếu tin gốc đã đóng/xóa), `PATCH /api/v1/seeker/applications/{id}/withdraw` (chỉ cho rút khi `SUBMITTED`).
   - Employer: `GET /api/v1/employer/applications` (lọc theo tin & trạng thái), `PATCH /api/v1/employer/applications/{id}/status` (chuyển sang `REVIEWING`, `ACCEPTED`, `INTERVIEW` bắt buộc `interviewTime` + `interviewLocation`, `REJECTED` bắt buộc `employerFeedback`; ghi `application_histories` và gửi `notifications` cho ứng viên).
   - Employer Talent Pool: `GET /api/v1/employer/talents` (tìm kiếm các CV đang bật `is_public = true`).
   - Notifications: `GET /api/v1/notifications`, `PATCH /api/v1/notifications/read-all`.
2. Frontend:
   - `pages/employer/candidatesPage.js` (Modal xử lý hồ sơ + xem CV snapshot) và `pages/employer/talentsPage.js`.
   - `pages/seeker/appsPage.js` (lọc pill trạng thái, Modal chi tiết có Timeline tiến trình và hộp Lịch phỏng vấn).
   - Hộp thông báo (Notification Drawer) trên Topbar ở cả 2 Layout Shell có badge số chưa đọc.
3. End-to-End Test: chạy trọn vòng đời `NTD đăng tin -> Duyệt -> Ứng viên nộp -> NTD hẹn phỏng vấn -> Ứng viên xem timeline`; xác minh sửa CV sau khi nộp KHÔNG làm đổi `cv_snapshot_json`.

VERIFICATION GATE 8:
- `mvn test` và `npm run build` xanh 100%.
- Cập nhật `README.md`: Phase 8 -> `✅ Hoàn thành` (`9/12 Phase — 75%`) + ghi Nhật ký Bàn giao.
```

### PHASE 9 — Quản trị Người dùng, NTD, Kiểm duyệt & Danh mục (FR8, FR9)
```text
Gate 8 đã đạt. Thực hiện **PHASE 9 (Admin Governance & Moderation)**:

1. Backend (`modules/admin/`):
   - Users & Employers: `GET/PUT/DELETE /api/v1/admin/users/{id}` (xóa mềm trả cảnh báo số tin/hồ sơ liên quan), `PATCH /lock` (khóa/mở khóa), `PATCH /verify` (xác minh/hủy xác minh NTD + gửi thông báo).
   - Moderation: `GET /api/v1/admin/jobs` (lọc theo trạng thái/từ khóa), `PATCH /api/v1/admin/jobs/{id}/moderate` (Duyệt / Từ chối / Ẩn / Hiện lại — **BẮT BUỘC nhập lý do** khi Từ chối hoặc Ẩn, gửi thông báo cho NTD).
   - Categories CRUD: `GET/POST/PUT/DELETE /api/v1/admin/categories` để Admin mở rộng ngành nghề/địa điểm động.
   - Ghi nhận tự động mọi thao tác quản trị vào bảng `audit_logs` (actor, action, target, reason, IP, timestamp).
2. Frontend (`pages/admin/`):
   - `usersPage.js`, `employersPage.js`, `moderationPage.js` (dùng `ReasonModal` khi Từ chối/Ẩn), `categoriesPage.js` trong `WorkspaceShell`.
3. Integration Test: test từ chối/ẩn tin thiếu lý do trả 400, token `SEEKER` gọi `/api/v1/admin/**` trả 403, kiểm tra bản ghi `audit_logs` được sinh ra chính xác.

VERIFICATION GATE 9:
- `mvn test` và `npm run build` xanh 100%.
- Cập nhật `README.md`: Phase 9 -> `✅ Hoàn thành` (`10/12 Phase — 83%`) + ghi Nhật ký Bàn giao.
```

### PHASE 10 — Thống kê, Biểu đồ, Audit Log & Thùng rác 30 ngày (FR10)
```text
Gate 9 đã đạt. Thực hiện **PHASE 10 (Analytics, Audit Logs & 30-Day Trash)**:

1. Backend (`modules/admin/`):
   - Analytics: `GET /api/v1/admin/stats` (KPI tổng quan, tỷ lệ tiếp nhận/phỏng vấn, số liệu theo 12 tháng, cơ cấu trạng thái; hỗ trợ lọc theo kỳ hoặc `fromDate..toDate` có validate `fromDate <= toDate`).
   - Export: `GET /api/v1/admin/stats/export` xuất file CSV chuẩn UTF-8 BOM cho Excel.
   - Audit Logs: `GET /api/v1/admin/logs` (tìm kiếm, phân trang).
   - Trash: `GET /api/v1/trash`, `POST /api/v1/trash/{type}/{id}/restore` (kiểm tra ràng buộc khóa ngoại & email trùng trước khi khôi phục), `DELETE /api/v1/trash/{type}/{id}` (xóa vĩnh viễn + xóa file vật lý) + Scheduled Job chạy 02:00 hàng ngày dọn rác quá 30 ngày.
2. Frontend:
   - `components/charts.js` (SVG Bar Chart & Donut Chart theo bảng màu Slate & Corporate Blue).
   - `pages/admin/statsPage.js` (KPI cards + bộ lọc kỳ/khoảng ngày + Biểu đồ + Xuất CSV & In PDF), `logsPage.js`, `trashPage.js` (dùng chung phân quyền cho cả Seeker/Employer/Admin).
3. Integration Test: test `fromDate > toDate` trả 400, test xuất CSV có header UTF-8 BOM, test khôi phục bản ghi từ Thùng rác.

VERIFICATION GATE 10:
- `mvn test` và `npm run build` xanh 100%.
- Cập nhật `README.md`: Phase 10 -> `✅ Hoàn thành` (`11/12 Phase — 92%`) + ghi Nhật ký Bàn giao.
```

### PHASE 11 — Security Sweep, UI Polish & Đóng gói Nghiệm thu (UAT Handover)
```text
Gate 10 đã đạt. Thực hiện **PHASE 11 (Hardening, Polish & Final Handover)**:

1. Security & Quality Sweep:
   - Rà soát 100% Controller đảm bảo đủ `@PreAuthorize` và kiểm tra ownership (IDOR).
   - Rà soát 100% Frontend đảm bảo không XSS, không console error, không inline handler, kiểm tra Responsive chuẩn trên 3 mốc `375px`, `768px`, `1440px`.
2. Hoàn thiện Tài liệu Bàn giao:
   - Hoàn thiện `README.md`: yêu cầu môi trường, chạy dự án trong tối đa 3 lệnh, bảng 3 tài khoản demo (`admin@demo.vn`, `nt@demo.vn`, `uv@demo.vn` / `123456`), link Swagger UI, và chốt bảng tiến độ **`12/12 Phase (100%)`**.
   - Tạo `docs/UAT-Checklist.md` ánh xạ đầy đủ FR1–FR10 kèm kịch bản kiểm thử từng luồng chính và luồng lỗi.
3. Chạy toàn bộ `mvn test` và `npm run build` lần cuối, xuất báo cáo nghiệm thu tổng thể.
```

---

## PHẦN 5: BỘ LỆNH "CHỈNH LÁI" DÀNH CHO TECH LEAD

- **Chống sửa chắp vá (Anti-Loop):** *"Dừng đoán mò. Đọc lại stacktrace và code liên quan, nêu 3 giả thuyết root cause, viết 1 test tái hiện lỗi rồi mới sửa tối giản nhất."*
- **Kiểm định thẩm mỹ (UI Taste Audit):** *"Audit lại trang vừa làm theo `tokens.css` (Slate & Corporate Blue): kiểm tra spacing, độ tương phản, Empty State, Loading Skeleton và hiển thị ở 375px rồi tinh chỉnh ngay."*
- **Chống phình code (Refactor):** *"Rà soát các file mới tạo, tách logic lặp > 2 lần thành helper/component dùng chung, xóa dead code và chạy lại test."*
- **Kiểm định bảo mật (Red-Team):** *"Đóng vai Pentester kiểm tra IDOR (User A tác động tài nguyên User B), upload file độc hại đổi đuôi `.pdf`, và gọi API Admin bằng token Seeker; bịt mọi lỗ hổng bằng test tự động."*