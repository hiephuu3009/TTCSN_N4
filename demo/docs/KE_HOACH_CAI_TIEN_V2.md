# JOBWEB V2 — KẾ HOẠCH CẢI TIẾN KIẾN TRÚC & GIAO DIỆN (PHASE 12 – PHASE 17)

> **Vai trò lập kế hoạch:** Principal / Senior Full-Stack Architect  
> **Trạng thái hiện tại của hệ thống:** `12/12 Phase (100% Production Baseline)` — `39/39` Backend Integration & E2E Tests PASS, `43` Frontend ES6 Modules Build PASS (`README.md`).  
> **Mục tiêu bản kế hoạch:** Nâng cấp **6 nhóm tính năng lớn** theo từng bước độc lập (**Vertical Slices: Phase 12 → Phase 17**), kế thừa tinh hoa UX từ thư mục tham chiếu `CODE/` và mẫu Menu cấp 2, **cam kết 0% phá vỡ (Zero-Regression)** đối với CSDL đang chạy, API hiện hữu, Snapshot ứng tuyển và toàn bộ 39 bài kiểm thử tự động.  
> **Trạng thái thực thi:** **CHƯA THAY ĐỔI MÃ NGUỒN** — Tài liệu thiết kế & lộ trình chi tiết chờ phê duyệt.

---

## PHẦN 1: ĐÁNH GIÁ HIỆN TRẠNG & NGUYÊN TẮC BẢO TOÀN HỆ THỐNG CŨ (ZERO-REGRESSION GUARDRAILS)

Qua rà soát toàn bộ `README.md`, `AGENTS.md`, CSDL Flyway (`V1`, `V2`), Backend Spring Boot 3.4.3, Frontend Vite Vanilla ES6 và bộ test hiện hữu (`PublicJobSearchIntegrationTest`, `CvIntegrationTest`, `SavedAndApplyIntegrationTest`, `AdminGovernanceIntegrationTest`, `AnalyticsAuditAndTrashIntegrationTest`, `SecuritySweepIntegrationTest`), mọi bước cải tiến **BẮT BUỘC** tuân thủ 7 nguyên tắc kiến trúc sau để không làm hỏng hệ thống cũ:

1. **Bảo toàn Checksum Flyway (`validate-on-migrate: true`):**
   - **TUYỆT ĐỐI KHÔNG** sửa `V1__init_schema.sql` hay `V2__seed_data.sql` vì MySQL Docker đang chạy sẽ báo lỗi lệch checksum ngay khi khởi động lại.
   - Mọi thay đổi CSDL phải viết vào migration mới (`V3__upgrade_v2_user_meta.sql`) với cột `NULL`-safe và câu lệnh backfill an toàn (tương thích cả MySQL 8.0 ở Production và H2 `ddl-auto: create-drop` ở môi trường Test).
2. **Mở rộng Hợp đồng API theo hướng Bổ sung (Additive-Only API Contract):**
   - Trong `PublicJobSearchIntegrationTest` (dòng 268, 326, 330, 422), bộ test hiện tại đang kiểm định trực tiếp các tham số `?level=...`, `?industryId=...`, `?salaryRange=1-999 -> 400 Bad Request` và `$.data.levels` của `/api/v1/categories`.
   - Do đó: khi **bỏ lọc Cấp bậc trên UI** và **đổi sang Combobox nhập + chọn gợi ý**, tầng Backend **giữ nguyên** các tham số cũ (`level`, `industryId`, `salaryRange`) để 100% test cũ xanh, đồng thời **bổ sung thêm** tham số linh hoạt (`industry`, `salaryText`) và nâng cấp so khớp `LIKE` không phân biệt hoa thường cho `location`, `workType`, `experienceReq`.
3. **Bảo toàn Tính Bất biến của CV Snapshot (`applications.cv_snapshot_json`):**
   - Khi thêm `avatarUrl`, `gender`, `dob` vào `CvContent` (`cvs.content_json`), các trường mới phải là **tùy chọn (nullable)** để toàn bộ CV cũ (như CV mẫu ở `V2__seed_data.sql`) và các đơn ứng tuyển cũ đọc lên bình thường, không lỗi Jackson Deserialization.
   - Khi ứng viên đổi ảnh chân dung CV mới, **không xóa vật lý file ảnh chân dung cũ** nếu file đó đang nằm trong bất kỳ `cv_snapshot_json` nào của đơn ứng tuyển đã nộp — đảm bảo Nhà tuyển dụng xem lại hồ sơ cũ không bao giờ bị vỡ ảnh (`404`).
4. **Tuân thủ Tuyệt đối Luật `AGENTS.md` (Zero `localStorage`, Zero Inline Event, Zero Emoji):**
   - **Lưu ngôn ngữ (`vi` / `en`) bằng First-Party Cookie** (`jobweb_lang=vi|en; SameSite=Lax; path=/`) kết hợp HTTP Header `Accept-Language`, **không dùng `localStorage`** để giữ nguyên chỉ số `0 localStorage` toàn dự án.
   - Cờ ngôn ngữ trên Topbar dùng **SVG Vector chuẩn** (`flagVi`, `flagEn` trong `icons.js`), không dùng ký tự Emoji (`🇻🇳`/`🇺🇸`).
   - Toàn bộ Combobox, Menu cấp 2, Tab thống kê chi tiết gắn sự kiện qua `addEventListener` / `delegate()`, `0` `onclick`/`onchange` inline.
5. **Mặc định Ngôn ngữ gốc `vi` cho API không truyền Header:**
   - Khi các Integration Test cũ gọi MockMvc không kèm `Accept-Language`, `LocaleResolver` mặc định trả về `Locale("vi")` để mọi assertion thông báo lỗi tiếng Việt hiện hữu không bị ảnh hưởng.
6. **Giữ nguyên Khóa Thiết kế Slate & Corporate Blue (`tokens.css`):**
   - Kế thừa bố cục và trải nghiệm tương tác của `CODE/` (`statOverviewHtml`, `statDetailView`, `.sv-card`, `.bar-f` combobox) và mẫu Menu tài khoản cấp 2, nhưng chuẩn hóa 100% màu sắc, bo góc, bóng đổ và typography theo `frontend/src/styles/tokens.css`.
7. **Triển khai Tuần tự từng Phase có Cổng Kiểm định (`mvn test` + `npm run build`):**
   - Hoàn thành trọn vẹn từng Phase từ `Phase 12` đến `Phase 17`; cuối mỗi Phase bắt buộc chạy xanh toàn bộ test cũ + test mới trước khi sang bước kế tiếp.

---

## PHẦN 2: KIẾN TRÚC TỔNG THỂ 6 HẠNG MỤC CẢI TIẾN

```mermaid
flowchart TD
    subgraph UI["Frontend (Vite + Vanilla ES6 Modules)"]
        I18N["Core i18n Engine (vi / en)\nCookie jobweb_lang + Reactive Re-render"]
        ACC["2-Level Account Menu (accountMenu.js)\nPortalShell & WorkspaceShell + SVG Lang Switch"]
        COMBO["Autocomplete Combobox (combobox.js)\n5 Bộ lọc (Bỏ Cấp bậc) + Gợi ý không dấu"]
        CVUI["Online CV Editor & 4 A4 Templates\nUpload Ảnh đại diện + Giới tính + Ngày sinh"]
        ADMUSER["Admin Edit User Modal (usersPage.js)\nBổ sung Giới tính + Ngày tháng năm sinh"]
        STATS["Admin Stats V2 (statsPage.js)\nTổng quát ở trên + KPI Cards -> Tab Chi tiết riêng"]
    end

    subgraph API["Backend (Spring Boot 3.4.3 + Java 21)"]
        LOC["AcceptHeaderLocaleResolver\nmessages_vi / messages_en"]
        AUTHAPI["AuthService / AuthUserResponse\nTrả kèm avatarUrl cho Header Menu"]
        JOBAPI["PublicJobService / JobSearchRepository\nLIKE linh hoạt + industry + salaryText parser"]
        CVAPI["CvService / CvContent + POST /seeker/cvs/avatar\nMagic Bytes JPG/PNG/WebP + Snapshot-safe"]
        USERAPI["AdminUserService + ProfileService\nĐồng bộ hai chiều gender & dob"]
        STATAPI["AdminStatsService / AdminStatsResponse\nKỳ Tháng/Quý/Năm + Chuỗi chi tiết theo nhóm"]
    end

    subgraph DB["MySQL 8.0 (Flyway)"]
        V1V2["V1 & V2 (Giữ nguyên 100% Checksum)"]
        V3["V3__upgrade_v2_user_meta.sql\nusers.(gender, dob) + Backfill từ seeker_profiles"]
    end

    I18N --> ACC & COMBO & CVUI & ADMUSER & STATS
    I18N -- "Accept-Language: vi|en" --> LOC
    ACC --> AUTHAPI
    COMBO --> JOBAPI
    CVUI --> CVAPI
    ADMUSER --> USERAPI
    STATS --> STATAPI
    USERAPI --> V3
    V3 --> V1V2
```

### Bảng Ánh xạ Yêu cầu → Giải pháp Kỹ thuật & Tương thích Ngược

| STT | Hạng mục yêu cầu | Hiện trạng (`demo`) | Thiết kế Cải tiến (`V2`) | Đảm bảo Không ảnh hưởng Hệ thống cũ |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **Hệ thống đa ngôn ngữ hỗ trợ thêm Tiếng Anh (`VI / EN`)** | Toàn bộ chuỗi giao diện & CSV đang cố định Tiếng Việt. | Xây dựng `core/i18n.js` + từ điển `locales/vi.js`, `locales/en.js`, nút cờ SVG cạnh menu tài khoản, header `Accept-Language` đồng bộ Backend `MessageSource` & xuất CSV song ngữ. | Mặc định `vi`; lưu bằng cookie `jobweb_lang` (`0` `localStorage`); fallback về `vi` nếu thiếu khóa dịch. |
| **2** | **Gộp chức năng tài khoản thành Menu cấp 2 giống ảnh mẫu** | Các mục cá nhân dàn ngang trên Topbar; nút Đổi mật khẩu & Đăng xuất tách rời; chip user chưa hiện ảnh thật. | Tạo `components/accountMenu.js` có nhóm menu cấp 2 đóng/mở (`⌄`), tạo nhanh CV, badge `Mới`, thông báo, đổi mật khẩu, chuyển tài khoản, đăng xuất; trả thêm `avatarUrl` ở `/auth/me`. | Mọi route `#/seeker/*`, `#/employer/*`, `#/admin/*`, `#/trash` giữ nguyên đường dẫn và phân quyền RBAC. |
| **3** | **Bỏ lọc Cấp bậc & Đổi `<select>` thành Nhập và Chọn từ gợi ý** | `homePage.js` dùng 6 thẻ `<select>` cứng (có `Cấp bậc`); Backend so khớp `=` tuyệt đối. | Gỡ ô `Cấp bậc` khỏi UI (còn 5 bộ lọc); tạo `components/combobox.js` cho phép vừa gõ tự do lọc gợi ý (hỗ trợ gõ không dấu) vừa chọn nhanh từ danh sách giống `CODE/jobs.js`. | Giữ nguyên tham số cũ (`level`, `industryId`, `salaryRange`) ở DTO Backend để pass 100% test cũ; thêm `industry` & `salaryText` + `LIKE` an toàn. |
| **4** | **Admin sửa người dùng bổ sung Giới tính & Ngày tháng năm sinh** | `usersPage.js` & `AdminUpdateUserRequest` chỉ có Email, SĐT, Họ tên/Công ty, Địa chỉ; bảng `users` chưa có `dob`/`gender` cho NTD/Admin. | Tạo `V3__upgrade_v2_user_meta.sql` thêm `gender`, `dob` vào `users` (backfill từ `seeker_profiles`), đồng bộ 2 chiều giữa `ProfileService` & `AdminUserService`; cập nhật Modal Sửa ở `usersPage.js`. | Cột `NULL`-safe; `V1` & `V2` giữ nguyên; Audit Log vẫn ghi nhận đầy đủ mọi lần Admin cập nhật. |
| **5** | **Phần CV thêm Ảnh đại diện, Giới tính & Ngày tháng năm sinh** | `CvContent` chưa có `avatarUrl`, `gender`, `dob`; 4 mẫu A4 chỉ hiện chữ và Email/SĐT/Địa chỉ. | Mở rộng `CvContent`, thêm API `POST /api/v1/seeker/cvs/avatar` (≤ 3MB, kiểm tra Magic Bytes), tự điền sẵn từ Hồ sơ ứng viên khi tạo mới, hiển thị khung ảnh chân dung + Giới tính + Ngày sinh trên cả 4 mẫu A4 (`t0..t3`) & thẻ CV. | Trường JSON mới là optional nên CV cũ & `cv_snapshot_json` cũ hiển thị bình thường (fallback sang chữ cái đầu họ tên khi chưa có ảnh). |
| **6** | **Sửa Thống kê Admin theo `CODE`: Tổng quát lên trên + Bấm KPI mở Tab thống kê riêng** | `statsPage.js` đặt 4 thẻ KPI lên đầu, biểu đồ ở dưới, không bấm vào từng thẻ để xem phân tích riêng được. | Đảo phần **Thống kê tổng quát** (3 thanh tỷ lệ `.sv-kpi-strip` + Biểu đồ cột & tròn tổng quan `.sv-res`) **lên trên** nhóm 4 thẻ KPI; khi bấm vào thẻ KPI mở **Tab Thống kê Chi tiết riêng** (`?tab=...`) có nút `← Quay lại tổng quan`, bộ lọc kỳ/loại giống hệt `CODE/manage.js`. | Giữ nguyên toàn bộ trường cũ trong `AdminStatsResponse` để pass test Phase 10; chỉ bổ sung thêm trường mới cho biểu đồ phân rã chi tiết. |

---

## PHẦN 3: KẾ HOẠCH TRIỂN KHAI CHI TIẾT THEO TỪNG BƯỚC (PHASE 12 → PHASE 17)

---

### BƯỚC 1 (PHASE 12): Nền tảng Đa ngôn ngữ `VI / EN` (i18n Architecture)

#### 1.1. Mục tiêu
Xây dựng lõi đa ngôn ngữ nhẹ, không phụ thuộc thư viện ngoài (Vanilla ES6 + Spring `MessageSource`), cho phép chuyển đổi tức thời **Tiếng Việt (`vi`) ↔ Tiếng Anh (`en`)** trên toàn hệ thống mà không tải lại trang và không dùng `localStorage`.

#### 1.2. Thiết kế Kỹ thuật Chi tiết
- **Frontend Core (`frontend/src/core/i18n.js`):**
  - Quản lý trạng thái ngôn ngữ hiện tại (`'vi'` mặc định, hỗ trợ `'en'`).
  - Đọc/ghi cookie `jobweb_lang` (`SameSite=Lax; path=/; max-age=31536000`) và cập nhật thuộc tính `document.documentElement.lang`.
  - Cung cấp các hàm chuẩn:
    - `t(key, params = {})`: tra cứu chuỗi dịch theo dot-path (VD: `t('nav.jobs')`, `t('home.foundJobs', { count: 12 })`), tự động fallback sang từ điển `vi` nếu thiếu khóa.
    - `tCategory(slugOrName)` & `tEnum(group, code)`: dịch mượt tên danh mục động (`Công nghệ thông tin` → `Information Technology`, `Hà Nội` → `Hanoi`, `Toàn thời gian` → `Full-time`, `Dưới 10 triệu` → `Under 10M VND`) và các enum trạng thái (`APPROVED`, `PENDING`, `SUBMITTED`, `INTERVIEW`...) trên giao diện mà **không làm thay đổi giá trị gốc gửi lên API lọc**.
    - `formatDateI18n(dateStr)` & `formatSalaryI18n(min, max)`: định dạng ngày (`dd/MM/yyyy` cho `vi`, `MMM dd, yyyy` cho `en`) và mức lương (`30 - 45 triệu` ↔ `30M - 45M VND`).
    - `setLocale(lang)` & `subscribeLocale(listener)`: thông báo cho `router` render lại màn hình hiện tại mượt mà, giữ nguyên route hash & query params.
- **Từ điển Song ngữ (`frontend/src/locales/vi.js` & `frontend/src/locales/en.js`):**
  - Tổ chức theo namespace rõ ràng: `common`, `nav`, `accountMenu`, `auth`, `home`, `jobDetail`, `company`, `profile`, `cv`, `saved`, `applications`, `employerJobs`, `ats`, `talents`, `adminUsers`, `adminEmployers`, `adminModeration`, `adminCategories`, `adminStats`, `adminLogs`, `trash`.
- **Đồng bộ API & Backend (`apiClient.js` + `LocaleConfig.java`):**
  - Trong `apiClient.js` (và hàm `exportCsv` ở `statsPage.js`): tự động đính kèm header `Accept-Language: vi` hoặc `en`.
  - Tạo `backend/src/main/java/com/jobweb/config/LocaleConfig.java` cấu hình `AcceptHeaderLocaleResolver` (default `Locale.forLanguageTag("vi")`) + `ResourceBundleMessageSource` (`messages_vi.properties`, `messages_en.properties`, UTF-8).
  - Cập nhật `AdminStatsService.exportStatsCsv` để xuất tiêu đề cột CSV theo ngôn ngữ người dùng đang chọn (`vi` hoặc `en`).
- **Nút chuyển ngôn ngữ trên Header (`icons.js`, `portalLayout.js`, `workspaceLayout.js`):**
  - Bổ sung 2 icon SVG chuẩn `flagVi` và `flagEn` vào `frontend/src/core/icons.js`.
  - Đặt nút chuyển đổi ngôn ngữ (hiển thị cờ SVG + nhãn `VI` / `EN`, tooltip rõ ràng) ngay sát bên phải Menu tài khoản giống vị trí lá cờ trong ảnh mẫu.

#### 1.3. Danh sách File Dự kiến
- **Tạo mới:**
  - `frontend/src/core/i18n.js`
  - `frontend/src/locales/vi.js`
  - `frontend/src/locales/en.js`
  - `backend/src/main/java/com/jobweb/config/LocaleConfig.java`
  - `backend/src/main/resources/i18n/messages_vi.properties`
  - `backend/src/main/resources/i18n/messages_en.properties`
  - `backend/src/test/java/com/jobweb/I18nLocaleIntegrationTest.java`
- **Cập nhật:**
  - `frontend/src/core/icons.js`, `frontend/src/core/apiClient.js`, `frontend/src/core/router.js`, `frontend/src/main.js`
  - Các file layout, components & pages trong `frontend/src/` để thay chuỗi tĩnh bằng `t(...)`.

#### 1.4. Cổng Kiểm định (Verification Gate)
- Toàn bộ 39 test cũ PASS 100% (mặc định `vi` không đổi).
- Test mới kiểm tra `GET /api/v1/admin/stats/export` với `Accept-Language: en` trả CSV tiếng Anh chuẩn UTF-8 BOM, với `Accept-Language: vi` trả CSV tiếng Việt.
- Đổi `VI ↔ EN` trên UI cập nhật tức thì cả `PortalShell`, `WorkspaceShell`, Modal và giữ nguyên sau khi F5 (qua cookie, `0` `localStorage`).

---

### BƯỚC 2 (PHASE 13): Gộp Chức năng Tài khoản thành Menu Cấp 2 (2-Level Account Dropdown)

#### 2.1. Mục tiêu
Thiết kế lại khu vực tài khoản trên thanh điều hướng theo đúng bố cục **Menu thả xuống cấp 2 (Accordion Dropdown)** trong ảnh mẫu: tinh gọn thanh Topbar, hiển thị ảnh đại diện/logo thật của người dùng và nhóm khoa học toàn bộ tác vụ cá nhân.

#### 2.2. Thiết kế Kỹ thuật Chi tiết
- **Backend — Bổ sung `avatarUrl` vào thông tin phiên đăng nhập (`AuthUserResponse` & `AuthService`):**
  - Thêm trường tùy chọn `String avatarUrl` vào `AuthUserResponse.java`.
  - Trong `AuthService.buildAuthUserResponse(User)`: lấy `seekerProfile.getAvatarUrl()` (nếu là `SEEKER`) hoặc `employerProfile.getLogoUrl()` (nếu là `EMPLOYER`).
  - Trong `profilePage.js` và `companyPage.js`: khi upload avatar/logo mới thành công, gọi `updateUser({ avatarUrl })` để ảnh trên thanh Header tự động cập nhật ngay lập tức.
- **Frontend — Component dùng chung `frontend/src/components/accountMenu.js`:**
  - **Nút kích hoạt (`.acc-trigger`):** Avatar tròn (`safeAssetUrl(user.avatarUrl)` hoặc chữ cái đầu tên) + Tên hiển thị + Mũi tên `▾` xoay mượt khi mở.
  - **Khung Popover (`.acc-popover`):** Bo góc `12px`, mũi tên trỏ lên đỉnh (`▲`), đổ bóng `--shadow-lg`, hỗ trợ đóng/mở từng nhóm cấp 2 (`data-acc-group-toggle` + `aria-expanded`):
    - **Với Ứng viên (`SEEKER`) — bám sát cấu trúc ảnh mẫu:**
      1. **Nhóm cấp 2 `Hồ sơ & CV` (`⌄` mở sẵn mặc định):**
         - `• Hồ sơ của tôi` → `#/seeker/profile`
         - `• Quản lý CV cá nhân` → `#/seeker/cvs`
      2. **Mục đơn `Tạo CV`** (icon bút/tài liệu) → điều hướng `#/seeker/cvs?action=create` (tự bật Modal Tạo CV trực tuyến).
      3. **Nhóm cấp 2 `Quản lý việc làm` (`⌄` mở sẵn mặc định):**
         - `• Việc làm dành cho bạn` *(kèm badge đỏ/xanh `Mới` / `New`)* → `#/`
         - `• Việc làm đã ứng tuyển` → `#/seeker/applications`
         - `• Việc làm đã lưu` → `#/seeker/saved`
         - `• Thùng rác cá nhân` → `#/trash`
      4. **Các mục tác vụ tài khoản bên dưới:**
         - `Thông báo hệ thống` (mở `NotificationDrawer`, hiển thị badge số chưa đọc nếu có)
         - `Quản lý bảo mật / Đổi mật khẩu` (mở `openChangePasswordModal`)
         - `Chuyển tài khoản` (icon `userPlus`: đăng xuất phiên hiện tại và mở ngay Modal Đăng nhập để đổi nhanh sang tài khoản khác)
         - `Đăng xuất` (icon `logOut`)
    - **Với Nhà tuyển dụng (`EMPLOYER`) & Quản trị viên (`ADMIN`):**
      - Áp dụng đồng nhất cùng 1 component `accountMenu.js` trên cả `PortalShell` và `WorkspaceShell` Topbar với các nhóm cấp 2 tương ứng theo vai trò:
        - *Employer:* Nhóm `Quản lý tuyển dụng ⌄` (`Tin tuyển dụng`, `Hồ sơ ứng viên`, `Kho CV công khai`), Nhóm `Hồ sơ doanh nghiệp ⌄` (`Thông tin công ty`, `Thùng rác`), kèm `Thông báo`, `Đổi mật khẩu`, `Chuyển tài khoản`, `Đăng xuất`.
        - *Admin:* Nhóm `Báo cáo & Nhật ký ⌄` (`Thống kê hệ thống`, `Audit Log`), Nhóm `Quản trị & Kiểm duyệt ⌄` (`Kiểm duyệt tin`, `Người dùng`, `Doanh nghiệp`, `Danh mục động`, `Thùng rác`), kèm `Thông báo`, `Đổi mật khẩu`, `Chuyển tài khoản`, `Đăng xuất`.
  - **Thu gọn Topbar của `PortalShell`:** Chỉ giữ link chính `Việc làm` (và nút nhanh vào Workspace với NTD/Admin), toàn bộ 5 link cá nhân rời rạc trước đây của Ứng viên được quy hoạch gọn vào Menu cấp 2 đúng chuẩn UX hiện đại.
  - **Responsive Mobile (`375px / 768px`):** Trên Drawer di động, hiển thị cùng cấu trúc cây cấp 2 đóng/mở mượt, không tràn khung nhìn.

#### 2.3. Danh sách File Dự kiến
- **Tạo mới:** `frontend/src/components/accountMenu.js`
- **Cập nhật:**
  - `backend/src/main/java/com/jobweb/modules/auth/dto/AuthUserResponse.java`
  - `backend/src/main/java/com/jobweb/modules/auth/service/AuthService.java`
  - `frontend/src/core/icons.js` (thêm `userPlus`, `filePlus`, `chevronDown` đồng bộ)
  - `frontend/src/layouts/portalLayout.js`, `frontend/src/layouts/workspaceLayout.js`
  - `frontend/src/pages/seeker/cvsPage.js` (bắt query `?action=create` mở ngay form tạo CV)
  - `frontend/src/pages/seeker/profilePage.js`, `frontend/src/pages/employer/companyPage.js`
  - `frontend/src/styles/layouts.css`, `frontend/src/styles/components.css`

#### 2.4. Cổng Kiểm định (Verification Gate)
- `AuthIntegrationTest` + kiểm thử `/api/v1/auth/me` trả đúng `avatarUrl` sau khi upload avatar/logo.
- Kiểm tra bàn phím (`Escape` đóng menu, `Tab` focus) và click ra ngoài tự đóng menu, không dùng `onclick` inline.

---

### BƯỚC 3 (PHASE 14): Bỏ Lọc Cấp bậc & Chuyển Bộ lọc sang Combobox (Nhập + Chọn từ Gợi ý)

#### 3.1. Mục tiêu
Loại bỏ bộ lọc **Cấp bậc (`level`)** trên trang Tìm kiếm Việc làm và chuyển đổi toàn bộ 5 bộ lọc còn lại từ `<select>` truyền thống sang **Combobox thông minh** (vừa nhập văn bản tự do có lọc gợi ý trực tiếp, vừa bấm chọn từ danh sách thả xuống giống `CODE/pages.js` & `CODE/jobs.js`).

#### 3.2. Thiết kế Kỹ thuật Chi tiết
- **Frontend — Component `frontend/src/components/combobox.js`:**
  - Cấu trúc chuẩn A11y (`role="combobox"`, `aria-expanded`, `aria-controls`, `autocomplete="off"`):
    - Ô `<input type="text">` cho phép gõ trực tiếp.
    - Nút xóa nhanh `✕` (`.combo-clear`) chỉ hiện khi ô có giá trị, bấm vào xóa trắng giá trị và tải lại kết quả.
    - Nút mũi tên `▾` (`.combo-chevron`) xoay `180deg` khi danh sách gợi ý mở.
    - Danh sách gợi ý `.combo-dropdown` lọc theo thời gian thực **không phân biệt dấu tiếng Việt** (VD: gõ `"ho chi minh"` hoặc `"hcm"` khớp gợi ý `"TP. Hồ Chí Minh"`; gõ `"cong nghe"` khớp `"Công nghệ thông tin"`).
    - Hỗ trợ phím mũi tên `↑` / `↓`, `Enter` (chọn mục đang highlight hoặc tìm theo chuỗi tự nhập), `Escape` (đóng dropdown) và tự đóng khi click ra ngoài.
- **Frontend — Cập nhật `frontend/src/pages/public/homePage.js`:**
  - Xóa trường `Cấp bậc` khỏi khu vực lọc, chuyển lưới `.filter-grid-6` thành `.filter-grid-5` cân đối trên Desktop (`5 cột`), Tablet (`2-3 cột`) và Mobile (`1 cột`):
    1. **Địa điểm** (gợi ý từ `categories.locations`)
    2. **Ngành nghề** (gợi ý từ `categories.industries` — khi chọn gợi ý truyền `industryId`, khi gõ tự do truyền `industry`)
    3. **Hình thức làm việc** (gợi ý từ `categories.workTypes`)
    4. **Kinh nghiệm** (gợi ý từ `categories.experiences`)
    5. **Mức lương** (gợi ý từ `categories.salaryRanges`, đồng thời cho phép gõ trực tiếp khoảng lương như `"15 - 25"`, `"Trên 20"`, `"Dưới 15"` giống `salOk` trong `CODE/jobs.js`!)
- **Backend — Mở rộng Tìm kiếm Tương thích Ngược (`modules/job/`):**
  - `JobSearchRequest.java` & `JobSearchCriteria.java`:
    - **Giữ nguyên** `level`, `industryId`, `salaryRange` (để 100% test cũ và deep-link cũ hoạt động y hệt).
    - **Thêm mới** `@Size(max = 120) String industry` và `@Size(max = 60) String salaryText`.
  - `PublicJobService.java`:
    - Viết bộ phân tích `parseFlexibleSalaryText(String salaryText)` hỗ trợ cả Tiếng Việt & Tiếng Anh (`"10 - 20"`, `"10~20"`, `"dưới 15"` / `"under 15"`, `"trên 30"` / `"over 30"`, `"từ 20"`, `"25"`) quy đổi ra `BigDecimal salaryFrom / salaryTo` (đơn vị triệu VNĐ), có chống tràn số an toàn.
  - `JobSearchRepository.java`:
    - `LEFT JOIN categories c_ind ON c_ind.id = j.industry_id` khi có `c.industry()`.
    - Chuyển so khớp `location`, `workType`, `experienceReq` sang `LOWER(...) LIKE :param ESCAPE '!'` với chuỗi `%escaped%` (vẫn khớp chính xác 100% khi chọn từ gợi ý và khớp linh hoạt khi người dùng tự gõ từ khóa ngắn).

#### 3.3. Danh sách File Dự kiến
- **Tạo mới:** `frontend/src/components/combobox.js`
- **Cập nhật:**
  - `backend/src/main/java/com/jobweb/modules/job/dto/JobSearchRequest.java`
  - `backend/src/main/java/com/jobweb/modules/job/repository/JobSearchCriteria.java`
  - `backend/src/main/java/com/jobweb/modules/job/repository/JobSearchRepository.java`
  - `backend/src/main/java/com/jobweb/modules/job/service/PublicJobService.java`
  - `frontend/src/pages/public/homePage.js`, `frontend/src/styles/components.css`
  - `backend/src/test/java/com/jobweb/PublicJobSearchIntegrationTest.java` (giữ nguyên toàn bộ test cũ + thêm test lọc `industry` text, `salaryText` tự nhập và `location` LIKE).

#### 3.4. Cổng Kiểm định (Verification Gate)
- Tất cả test cũ trong `PublicJobSearchIntegrationTest` (kể cả test `invalidSearchParamsShouldReturnBadRequest` và `searchShouldCombineSixFiltersSortAndPaginate`) PASS 100%.
- Test mới xác minh gõ tự do `"Hồ Chí Minh"`, ngành `"Tài chính"`, lương `"20 - 35"` trả đúng kết quả phân trang và an toàn trước SQL Injection.

---

### BƯỚC 4 (PHASE 15): Quản trị viên Sửa Người dùng — Bổ sung Giới tính & Ngày tháng năm sinh

#### 4.1. Mục tiêu
Bổ sung đầy đủ 2 trường **Giới tính (`gender`)** và **Ngày tháng năm sinh (`dob`)** vào chức năng Quản lý & Chỉnh sửa thông tin người dùng của Quản trị viên (`/admin/users`), đồng bộ dữ liệu xuyên suốt với Hồ sơ ứng viên (`/seeker/profile`).

#### 4.2. Thiết kế Kỹ thuật Chi tiết
- **Database Migration (`V3__upgrade_v2_user_meta.sql`):**
  - Bảng `seeker_profiles` hiện đã có `dob` và `gender`, nhưng bảng `users` chưa có nên tài khoản `EMPLOYER` và `ADMIN` chưa lưu được 2 trường này khi Admin chỉnh sửa tại `/admin/users`.
  - Tạo file mới `backend/src/main/resources/db/migration/V3__upgrade_v2_user_meta.sql`:
    ```sql
    ALTER TABLE users
        ADD COLUMN dob DATE NULL AFTER phone,
        ADD COLUMN gender VARCHAR(20) NULL AFTER dob;

    UPDATE users u
    INNER JOIN seeker_profiles sp ON sp.user_id = u.id
    SET u.dob = sp.dob,
        u.gender = sp.gender
    WHERE u.dob IS NULL AND u.gender IS NULL;
    ```
- **Backend (`User.java`, `AdminUserResponse.java`, `AdminUpdateUserRequest.java`, `AdminUserService.java`, `ProfileService.java`):**
  - Ánh xạ `dob` (`LocalDate`) và `gender` (`String`, tối đa 20 ký tự) vào `User.java`.
  - Mở rộng `AdminUserResponse` trả thêm `LocalDate dob`, `String gender` (ưu tiên `seekerProfile.dob/gender` nếu có, fallback `user.dob/gender`).
  - Mở rộng `AdminUpdateUserRequest`:
    - `@Past(message = "Ngày sinh phải là ngày trong quá khứ.") LocalDate dob`
    - `@Size(max = 20, message = "Giới tính tối đa 20 ký tự.") String gender` (chuẩn hóa giá trị hợp lệ: `Nam`, `Nữ`, `Khác` hoặc `null`).
  - **Đồng bộ 2 chiều chặt chẽ:**
    - Khi Admin sửa user ở `AdminUserService.updateUser`: cập nhật `user.setDob(...)`, `user.setGender(...)`, và nếu `user.getRole() == Role.SEEKER` thì cập nhật đồng thời `seekerProfile.setDob(...)`, `seekerProfile.setGender(...)`.
    - Khi Ứng viên tự sửa hồ sơ ở `ProfileService.updateSeekerProfile`: cập nhật đồng thời cả `seekerProfile` và `user` để dữ liệu không bao giờ lệch nhau.
- **Frontend (`frontend/src/pages/admin/usersPage.js`):**
  - Trong `openEditUserModal(user)`: bổ sung hàng 2 cột gồm:
    - **Giới tính (`#au-gender`)**: chọn `Nam` / `Nữ` / `Khác` (hiển thị theo ngôn ngữ `VI/EN` hiện tại, lưu giá trị chuẩn).
    - **Ngày tháng năm sinh (`#au-dob`)**: `<input type="date" max="YYYY-MM-DD">` có kiểm tra ngày sinh không vượt quá ngày hiện tại và hiển thị lỗi inline `data-error-for="dob"`.
  - Hiển thị thêm thông tin Giới tính & Ngày sinh gọn gàng dưới dòng thông tin phụ của bảng người dùng (nếu đã cập nhật).

#### 4.3. Danh sách File Dự kiến
- **Tạo mới:** `backend/src/main/resources/db/migration/V3__upgrade_v2_user_meta.sql`
- **Cập nhật:**
  - `backend/src/main/java/com/jobweb/modules/user/entity/User.java`
  - `backend/src/main/java/com/jobweb/modules/user/service/ProfileService.java`
  - `backend/src/main/java/com/jobweb/modules/admin/dto/AdminUserResponse.java`
  - `backend/src/main/java/com/jobweb/modules/admin/dto/AdminUpdateUserRequest.java`
  - `backend/src/main/java/com/jobweb/modules/admin/service/AdminUserService.java`
  - `frontend/src/pages/admin/usersPage.js`
  - `backend/src/test/java/com/jobweb/AdminGovernanceIntegrationTest.java`

#### 4.4. Cổng Kiểm định (Verification Gate)
- Kiểm thử Flyway migrate `V1 -> V2 -> V3` thành công trên MySQL 8 và JPA `create-drop` trên H2.
- Test tích hợp xác minh: Admin cập nhật `gender` + `dob` cho Seeker (đồng bộ sang `/api/v1/seeker/profile`) và cho Employer; truyền ngày sinh ở tương lai bị chặn `400 Bad Request` kèm `errors.dob`; ghi đúng `audit_logs`.

---

### BƯỚC 5 (PHASE 16): Bổ sung Ảnh đại diện, Giới tính & Ngày tháng năm sinh cho Hệ thống CV

#### 5.1. Mục tiêu
Nâng cấp trình tạo/sửa CV trực tuyến và bộ 4 mẫu thiết kế CV chuẩn in A4 (`t0..t3`) để hỗ trợ đầy đủ **Ảnh chân dung / đại diện (`avatarUrl`)**, **Giới tính (`gender`)** và **Ngày tháng năm sinh (`dob`)**, tương thích 100% với Kho CV công khai và Snapshot ứng tuyển.

#### 5.2. Thiết kế Kỹ thuật Chi tiết
- **Backend — Mở rộng `CvContent` & API Upload Ảnh Chân dung CV (`modules/cv/`, `modules/admin/TrashService`):**
  - Cập nhật record `CvContent.java` (bổ sung 3 trường tùy chọn, không bắt buộc để tương thích ngược tuyệt đối với JSON cũ):
    - `String avatarUrl`: kiểm tra `@Size(max = 500)` và `@Pattern(regexp = "^(/uploads/[a-zA-Z0-9_\\-/]+\\.(jpg|jpeg|png|webp))?$")` — khóa chặt chỉ cho phép đường dẫn nội bộ `/uploads/...` hợp lệ, triệt tiêu hoàn toàn nguy cơ chèn `javascript:`, `data:` độc hại hoặc SSRF khi render CV cho Nhà tuyển dụng!
    - `@Size(max = 20) String gender`
    - `@Past(message = "Ngày sinh trên CV phải là ngày trong quá khứ.") LocalDate dob`
  - Bổ sung endpoint `POST /api/v1/seeker/cvs/avatar` (`consumes = MULTIPART_FORM_DATA_VALUE`, `@PreAuthorize("hasRole('SEEKER')")`) trong `SeekerCvController` & `CvService`:
    - Sử dụng `storageService.storeImage(file, "cv-avatars", null)` kiểm tra kích thước `≤ 3MB` và **Magic Bytes** thực tế (`JPG`, `PNG`, `WebP`).
    - Trả về `{ "avatarUrl": "/uploads/cv-avatars/<uuid>.<ext>" }`.
    - **Bảo vệ Snapshot ứng tuyển:** Không xóa ảnh cũ ngay lúc sửa CV để tránh làm hỏng ảnh trong `applications.cv_snapshot_json` của các đơn đã nộp trước đó; chỉ dọn file vật lý khi CV bị xóa vĩnh viễn khỏi Thùng rác và không còn đơn ứng tuyển nào tham chiếu.
- **Frontend — Form Tạo/Sửa CV & 4 Mẫu A4 (`cvsPage.js`, `cvRenderer.js`, `cv-templates.css`, `talentsPage.js`):**
  - **Tự động điền thông tin thông minh (`cvsPage.js`):** Khi bấm *Tạo CV trực tuyến mới*, tự động lấy sẵn `avatarUrl`, `gender`, `dob`, `address` từ hồ sơ cá nhân của ứng viên (`GET /api/v1/seeker/profile`) để ứng viên không phải nhập lại từ đầu.
  - **Khung tải ảnh chân dung trong Modal CV:**
    - Hiển thị khung xem trước ảnh tỷ lệ chân dung/vuông bo góc đẹp, nút **Chọn ảnh đại diện** (`JPG/PNG/WebP ≤ 3MB`) và nút **Gỡ ảnh** (quay về avatar chữ cái đầu).
    - Khi người dùng chọn file mới, tải ảnh lên `/seeker/cvs/avatar` khi bấm Lưu CV (có trạng thái loading chống bấm đúp).
  - **Bổ sung trường Giới tính & Ngày sinh vào Form CV:** Đặt cùng nhóm thông tin cá nhân với kiểm tra hợp lệ phía client & server.
  - **Nâng cấp hiển thị trên cả 4 mẫu A4 (`cvRenderer.js` & `cv-templates.css`):**
    - `t0` (*Cơ bản*), `t1` (*Rực rỡ*), `t2` (*Thiên nhiên* — cột trái), `t3` (*Thanh lịch*): bổ sung khung ảnh đại diện sắc nét (`safeAssetUrl(content.avatarUrl)`, fallback khung chữ cái đầu sang trọng nếu ứng viên không dùng ảnh) và hiển thị `Giới tính` + `Ngày sinh` (định dạng theo ngôn ngữ `VI/EN`) trong khối Liên hệ / Thông tin cá nhân.
    - Tinh chỉnh `@media print` (`body.is-printing-cv`) đảm bảo ảnh không méo (`object-fit: cover`), không rớt trang A4.
  - **Thẻ danh sách CV (`cvsPage.js` & `talentsPage.js`):** Hiển thị ảnh đại diện thu nhỏ của CV thay cho icon mặc định khi CV có ảnh.

#### 5.3. Danh sách File Dự kiến
- **Cập nhật:**
  - `backend/src/main/java/com/jobweb/modules/cv/dto/CvContent.java`
  - `backend/src/main/java/com/jobweb/modules/cv/service/CvService.java`
  - `backend/src/main/java/com/jobweb/modules/cv/controller/SeekerCvController.java`
  - `frontend/src/pages/seeker/cvsPage.js`
  - `frontend/src/components/cvRenderer.js`
  - `frontend/src/pages/employer/talentsPage.js`
  - `frontend/src/styles/cv-templates.css`, `frontend/src/styles/components.css`
  - `backend/src/test/java/com/jobweb/CvIntegrationTest.java`

#### 5.4. Cổng Kiểm định (Verification Gate)
- CV mẫu cũ (không có `avatarUrl`, `gender`, `dob`) vẫn đọc, sửa, xem trước A4 và ứng tuyển bình thường 100%.
- Test tích hợp kiểm tra: upload ảnh `.txt` giả mạo `.png` vào `/api/v1/seeker/cvs/avatar` bị chặn `400` bởi Magic Bytes; chèn `avatarUrl = "javascript:alert(1)"` vào JSON bị chặn `400`; nộp đơn xong đổi ảnh CV gốc thì `cv_snapshot_json` của đơn cũ vẫn giữ nguyên ảnh ban đầu.

---

### BƯỚC 6 (PHASE 17): Tái cấu trúc Thống kê Hệ thống Quản trị viên theo `CODE/` & Nghiệm thu Tổng thể

#### 6.1. Mục tiêu
Thiết kế lại trang **Thống kê Hệ thống (`/admin/stats`)** của Quản trị viên theo đúng kiến trúc giao diện trong thư mục `CODE/` (`pages.js` + `manage.js` + `style.css`):
1. Đưa khối **Thống kê tổng quát** (dải tỷ lệ tiến độ + biểu đồ cột theo tháng + biểu đồ tròn cơ cấu) **lên trên** phần 4 chỉ số KPI (*Tổng người dùng mới, Tổng tin tuyển dụng, Tổng hồ sơ ứng tuyển, Tỷ lệ tiếp nhận / Phỏng vấn*).
2. Khi bấm vào bất kỳ thẻ chỉ số nào ở bên dưới, mở ra **1 Tab Thống kê Chi tiết riêng** cho chỉ số đó (có nút `← Quay lại tổng quan`, bộ lọc khoảng thời gian & phân loại dữ liệu riêng như trong `CODE/manage.js`).

#### 6.2. Thiết kế Kỹ thuật Chi tiết
- **Backend — Mở rộng Dữ liệu Phân tích Đa chiều (`AdminStatsResponse.java` & `AdminStatsService.java`):**
  - **Giữ nguyên 100% các trường hiện có** trong `AdminStatsResponse` để không ảnh hưởng `AnalyticsAuditAndTrashIntegrationTest`.
  - **Bổ sung thêm các trường phục vụ giao diện `CODE`:**
    - `long activeOpenJobs`: số tin đang hoạt động thực tế (`APPROVED`, chưa quá hạn `deadline`, NTD `ACTIVE`).
    - `double activeJobRatePercent`: tỷ lệ tin đang hoạt động / tổng tin (`%`).
    - `double avgApplicationsPerJob`: trung bình số hồ sơ / tin tuyển dụng (làm tròn 1 chữ số thập phân).
    - `List<DetailedMonthlyPoint> detailedMonthlySeries`: chuỗi 12 tháng chứa đầy đủ các đường phân tách: `month`, `seekers`, `employers`, `totalJobs`, `approvedJobs`, `totalApplications`, `acceptedApplications`, `interviewApplications`.
    - `List<StatusSlice> userRoleBreakdown`: cơ cấu phân bố tài khoản (`Ứng viên`, `Nhà tuyển dụng`).
  - **Mở rộng bộ lọc kỳ (`period`) trong `AdminStatsService.resolveDateRange`:**
    - Hỗ trợ thêm `THIS_MONTH` (*Tháng này*), `THIS_QUARTER` (*Quý này*), `THIS_YEAR` (*Năm nay*), `LAST_YEAR` (*Năm ngoái*) bên cạnh `7D`, `30D`, `90D`, `12M`, `ALL`, `CUSTOM` (`fromDate..toDate`).
- **Frontend — Giao diện 2 Chế độ tại `frontend/src/pages/admin/statsPage.js` + `charts.js`:**
  - **Chế độ 1: Màn hình Tổng quan Mặc định (`#/admin/stats`)**
    1. **Khối Trên — Thống kê tổng quát (`.sv-ov-sec`):**
       - Tiêu đề phần + Thanh lọc nhanh kỳ thống kê / ngày + Nút `In PDF` & `Xuất CSV (Excel)`.
       - **Dải 3 thẻ tỷ lệ kèm thanh Progress (`.sv-kpi-strip`)** kế thừa từ `statOverviewHtml()` trong `CODE`:
         - *Tỷ lệ tin đang hoạt động* (`activeJobRatePercent%` — `activeOpenJobs / totalJobs tin`)
         - *Tỷ lệ hồ sơ hẹn phỏng vấn* (`interviewRatePercent%` — `interviewApplications / totalApplications hồ sơ`)
         - *Trung bình hồ sơ / tin tuyển dụng* (`avgApplicationsPerJob` — `hồ sơ / tin`)
       - **Khối 2 Biểu đồ Tổng quát cạnh nhau (`.sv-res`: cột trái `1.7fr`, cột phải `1fr`):**
         - Panel trái: *Hoạt động tuyển dụng theo tháng* (Chú giải tổng số + Biểu đồ cột nhóm 3 chuỗi: `Tin đăng`, `Hồ sơ nộp`, `Hẹn phỏng vấn`).
         - Panel phải: *Cơ cấu trạng thái hồ sơ ứng tuyển* (Biểu đồ tròn/donut + Chú giải tỷ lệ `%`, số lượng và dòng `Tổng cộng`).
    2. **Khối Dưới — Chỉ số chi tiết có thể bấm (`.sv-detail-sec`):**
       - Hiển thị 4 thẻ KPI tương tác chính (`.sv-card` có icon màu `.sv-ic`, nhãn `"Chi tiết →"` hiện khi hover, hỗ trợ click & phím `Enter`/`Space`):
         1. **Tổng người dùng mới** (`data.totalUsers` — phụ đề: `Ứng viên · NTD · Đã xác minh`) → bấm mở Tab `users`
         2. **Tổng tin tuyển dụng** (`data.totalJobs` — phụ đề: `Đang tuyển · Chờ duyệt`) → bấm mở Tab `jobs`
         3. **Tổng hồ sơ ứng tuyển** (`data.totalApplications` — phụ đề: `Phù hợp · Phỏng vấn`) → bấm mở Tab `applications`
         4. **Tỷ lệ tiếp nhận / Phỏng vấn** (`acceptRatePercent% / interviewRatePercent%`) → bấm mở Tab `conversion`
  - **Chế độ 2: Tab Thống kê Chi tiết Riêng (`#/admin/stats?tab=users|jobs|applications|conversion`)**
    - Kế thừa trọn vẹn luồng `statOpen(k)` → `statDetailView()` → `statDraw()` trong `CODE/manage.js`, đồng bộ lên URL query `?tab=...` để hỗ trợ nút Back trình duyệt và F5:
      - **Header riêng:** Tiêu đề *"Chi tiết thống kê"* + phụ đề *"Phân tích chuyên sâu theo chỉ số: **\<Tên chỉ số\>***"* + nút **`← Quay lại tổng quan`** (`.sv-back`) + thanh chuyển nhanh giữa 4 tab chỉ số.
      - **Thanh công cụ lọc riêng (`.sv-bar`):**
        - Chọn *Khoảng thời gian* (`Tháng này`, `Quý này`, `Năm nay`, `Năm ngoái`, `7 ngày`, `30 ngày`, `90 ngày`, `12 tháng`, `Tất cả`, hoặc `Từ ngày..Đến ngày`).
        - Chọn *Phân loại dữ liệu* (`Tất cả`, `Người dùng`, `Tin tuyển dụng`, `Hồ sơ ứng tuyển`, `Tỷ lệ tiếp nhận / Phỏng vấn` — tự chọn sẵn đúng loại của thẻ vừa bấm).
        - Nút *Áp dụng bộ lọc*, *Xuất CSV*, *In PDF*.
      - **Biểu đồ phân tích chuyên biệt 2 cột (`.sv-res`):**
        - *Tab Người dùng (`users`):* Biểu đồ cột tăng trưởng theo tháng (`Ứng viên` vs `Nhà tuyển dụng`) + Biểu đồ tròn phân bố vai trò tài khoản.
        - *Tab Tin tuyển dụng (`jobs`):* Biểu đồ cột theo tháng (`Tin đăng` vs `Tin đã duyệt`) + Biểu đồ tròn cơ cấu 6 trạng thái tin tuyển dụng.
        - *Tab Hồ sơ ứng tuyển (`applications`):* Biểu đồ cột theo tháng (`Hồ sơ nộp` vs `Đã tiếp nhận` vs `Hẹn phỏng vấn`) + Biểu đồ tròn cơ cấu trạng thái hồ sơ.
        - *Tab Tỷ lệ tiếp nhận / Phỏng vấn (`conversion`):* Biểu đồ cột so sánh phễu chuyển đổi theo tháng + Biểu đồ tròn tỷ lệ xử lý thành công vs từ chối/rút đơn & dải KPI tỷ lệ chi tiết.

#### 6.3. Danh sách File Dự kiến
- **Cập nhật:**
  - `backend/src/main/java/com/jobweb/modules/admin/dto/AdminStatsResponse.java`
  - `backend/src/main/java/com/jobweb/modules/admin/service/AdminStatsService.java`
  - `frontend/src/components/charts.js` (hỗ trợ multi-series động 2–3 cột & legend chuẩn `.sv-leg`)
  - `frontend/src/pages/admin/statsPage.js`
  - `frontend/src/styles/components.css` (chuẩn hóa các lớp `.sv-ov-sec`, `.sv-kpi-strip`, `.sv-res`, `.sv-card`, `.sv-back` theo `tokens.css` & responsive `375px / 768px / 1440px`)
  - `backend/src/test/java/com/jobweb/AnalyticsAuditAndTrashIntegrationTest.java`
  - `docs/UAT-Checklist.md`, `README.md` (đồng bộ tiến độ bàn giao V2)

#### 6.4. Cổng Kiểm định Nghiệm thu Toàn Hệ thống (Final Verification Gate)
- `cd backend && mvn test`: **100% PASS** (39 test cũ + toàn bộ test mới của Phase 12–17).
- `cd frontend && npm run build`: **100% PASS** (`0` lỗi biên dịch, `0` cảnh báo).
- Quét tĩnh toàn bộ mã nguồn: `0` `localStorage`, `0` inline `onclick`/`onchange`, `0` `TODO/FIXME`, `0` Emoji trong UI.
- Kiểm thử trình duyệt thực tế ở 3 độ phân giải (`1440px`, `768px`, `375px`) trên cả 2 ngôn ngữ `VI` & `EN` và chế độ In PDF (`CV A4` + `Báo cáo Thống kê`).

---

## PHẦN 4: BỘ PROMPT ĐIỀU KHIỂN THỰC THI TỪNG BƯỚC (SẴN SÀNG CHẠY KHI DUYỆT)

> Khi muốn bắt đầu triển khai, bạn có thể yêu cầu thực hiện tuần tự từng Phase (hoặc duyệt chạy toàn bộ từ Phase 12 → Phase 17):

1. **Thực thi Phase 12:** *"Thực hiện Phase 12 theo `docs/KE_HOACH_CAI_TIEN_V2.md`: Xây dựng hệ thống đa ngôn ngữ VI/EN toàn cục, nút chuyển ngôn ngữ cờ SVG trên Header và đồng bộ Backend Locale."*
2. **Thực thi Phase 13:** *"Thực hiện Phase 13 theo `docs/KE_HOACH_CAI_TIEN_V2.md`: Gộp chức năng tài khoản thành Menu cấp 2 giống ảnh mẫu trên Header cho các vai trò và hiển thị avatar thật."*
3. **Thực thi Phase 14:** *"Thực hiện Phase 14 theo `docs/KE_HOACH_CAI_TIEN_V2.md`: Bỏ lọc theo cấp bậc và chuyển 5 bộ lọc tìm kiếm việc làm sang Combobox nhập và chọn từ gợi ý."*
4. **Thực thi Phase 15:** *"Thực hiện Phase 15 theo `docs/KE_HOACH_CAI_TIEN_V2.md`: Tạo Flyway V3 và bổ sung Giới tính, Ngày tháng năm sinh vào chức năng Admin sửa thông tin người dùng."*
5. **Thực thi Phase 16:** *"Thực hiện Phase 16 theo `docs/KE_HOACH_CAI_TIEN_V2.md`: Bổ sung upload Ảnh đại diện, Giới tính và Ngày tháng năm sinh cho CV trực tuyến trên cả 4 mẫu in A4."*
6. **Thực thi Phase 17:** *"Thực hiện Phase 17 theo `docs/KE_HOACH_CAI_TIEN_V2.md`: Cải tiến trang Thống kê Admin đưa phần Thống kê tổng quát lên trên và mở Tab chi tiết riêng khi bấm từng chỉ số KPI, sau đó nghiệm thu toàn diện và cập nhật README.md."*

---

## PHẦN 5: MA TRẬN QUẢN TRỊ RỦI RO (SENIOR RISK MITIGATION)

| Rủi ro tiềm ẩn | Mức độ | Giải pháp phòng ngừa đã khóa trong Kế hoạch |
| :--- | :---: | :--- |
| Lệch checksum Flyway trên Docker MySQL đang chạy | Cao | Tuyệt đối không đụng vào `V1` & `V2`; mọi cột mới đặt trong `V3__upgrade_v2_user_meta.sql` với `NULL` default. |
| Gãy bài test cũ khi bỏ bộ lọc `level` hoặc đổi Combobox | Cao | Chỉ gỡ ô `level` trên UI; giữ nguyên tham số `level`, `industryId`, `salaryRange` ở Backend DTO và bổ sung thêm `industry`, `salaryText`. |
| Vỡ ảnh chân dung trong đơn ứng tuyển cũ khi ứng viên đổi ảnh CV | Trung bình | Tách thư mục `/uploads/cv-avatars/`, lưu đường dẫn độc lập vào `cv_snapshot_json` và không xóa file ảnh đang được tham chiếu bởi đơn ứng tuyển. |
| Đổi ngôn ngữ sang Tiếng Anh làm lệch giá trị lọc CSDL (VD: `"Hà Nội"` vs `"Hanoi"`) | Trung bình | Tách biệt **value gốc** (`data-value="Hà Nội"`) gửi API và **nhãn hiển thị đã dịch** (`tCategory`), đồng thời Combobox tìm kiếm khớp cả chuỗi tiếng Việt lẫn bản dịch tiếng Anh! |
| Tràn giao diện trên màn hình nhỏ (`375px`) khi mở Menu cấp 2 hoặc Combobox | Thấp | Giới hạn `max-width: calc(100vw - 24px)` cho popover, tích hợp cây menu cấp 2 vào Mobile Drawer và kiểm thử responsive tại 3 mốc `1440/768/375px`. |
