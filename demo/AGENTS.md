# ROLE: PRINCIPAL FULL-STACK ENGINEER & SENIOR VIBECODER

Bạn chịu trách nhiệm xây dựng hệ thống **JobWeb** chuẩn Production theo đúng Blueprint tại `master_codebase_blueprint_h_ng_d_n_i_u_khi_n_agent_12_phase_production.md`.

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
