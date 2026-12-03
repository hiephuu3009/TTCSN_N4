package com.jobweb.modules.admin.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.modules.admin.dto.AdminDeleteUserResponse;
import com.jobweb.modules.admin.dto.AdminUpdateUserRequest;
import com.jobweb.modules.admin.dto.AdminUserResponse;
import com.jobweb.modules.admin.dto.LockUserRequest;
import com.jobweb.modules.admin.dto.VerifyEmployerRequest;
import com.jobweb.modules.admin.service.AdminUserService;
import com.jobweb.modules.admin.service.AuditLogService;
import com.jobweb.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/users")
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin Users & Employers", description = "Quản trị tài khoản người dùng & xác minh doanh nghiệp (FR8)")
public class AdminUserController {

    private final AdminUserService adminUserService;

    public AdminUserController(AdminUserService adminUserService) {
        this.adminUserService = adminUserService;
    }

    @GetMapping
    @Operation(summary = "Danh sách người dùng / nhà tuyển dụng (lọc theo role, status, verificationStatus, keyword)")
    public ApiResponse<List<AdminUserResponse>> listUsers(
            @RequestParam(value = "role", required = false) String role,
            @RequestParam(value = "status", required = false) String status,
            @RequestParam(value = "verificationStatus", required = false) String verificationStatus,
            @RequestParam(value = "keyword", required = false) String keyword
    ) {
        return ApiResponse.ok(adminUserService.listUsers(role, status, verificationStatus, keyword));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Chi tiết một tài khoản kèm số lượng tin/hồ sơ/CV liên quan")
    public ApiResponse<AdminUserResponse> getUserDetail(@PathVariable Long id) {
        return ApiResponse.ok(adminUserService.getUserDetail(id));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Cập nhật thông tin tài khoản người dùng và ghi audit log")
    public ApiResponse<AdminUserResponse> updateUser(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id,
            @Valid @RequestBody AdminUpdateUserRequest request,
            HttpServletRequest httpRequest
    ) {
        return ApiResponse.ok(
                adminUserService.updateUser(principal.getId(), id, request, AuditLogService.extractClientIp(httpRequest)),
                "Đã cập nhật thông tin tài khoản."
        );
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Xóa mềm tài khoản vào Thùng rác (trả cảnh báo số tin/hồ sơ liên quan) và ghi audit log")
    public ApiResponse<AdminDeleteUserResponse> softDeleteUser(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id,
            @RequestParam(value = "reason", required = false) String reason,
            HttpServletRequest httpRequest
    ) {
        AdminDeleteUserResponse result = adminUserService.softDeleteUser(
                principal.getId(), id, reason, AuditLogService.extractClientIp(httpRequest)
        );
        return ApiResponse.ok(result, result.warningMessage());
    }

    @PatchMapping("/{id}/lock")
    @Operation(summary = "Khóa hoặc mở khóa tài khoản người dùng")
    public ApiResponse<AdminUserResponse> toggleLock(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id,
            @Valid @RequestBody LockUserRequest request,
            HttpServletRequest httpRequest
    ) {
        AdminUserResponse updated = adminUserService.toggleLockUser(
                principal.getId(), id, request, AuditLogService.extractClientIp(httpRequest)
        );
        String msg = Boolean.TRUE.equals(request.locked())
                ? "Đã khóa tài khoản người dùng."
                : "Đã mở khóa tài khoản người dùng.";
        return ApiResponse.ok(updated, msg);
    }

    @PatchMapping("/{id}/verify")
    @Operation(summary = "Xác minh / Từ chối / Đặt lại trạng thái xác minh Nhà tuyển dụng + gửi thông báo")
    public ApiResponse<AdminUserResponse> verifyEmployer(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id,
            @Valid @RequestBody VerifyEmployerRequest request,
            HttpServletRequest httpRequest
    ) {
        return ApiResponse.ok(
                adminUserService.verifyEmployer(principal.getId(), id, request, AuditLogService.extractClientIp(httpRequest)),
                "Đã cập nhật trạng thái xác minh doanh nghiệp."
        );
    }
}
