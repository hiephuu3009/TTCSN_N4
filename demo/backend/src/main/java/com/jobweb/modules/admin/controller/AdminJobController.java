package com.jobweb.modules.admin.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.modules.admin.dto.AdminJobResponse;
import com.jobweb.modules.admin.dto.ModerateJobRequest;
import com.jobweb.modules.admin.service.AdminJobService;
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
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/jobs")
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin Job Moderation", description = "Kiểm duyệt, từ chối, ẩn và hiển thị lại tin tuyển dụng (FR9)")
public class AdminJobController {

    private final AdminJobService adminJobService;

    public AdminJobController(AdminJobService adminJobService) {
        this.adminJobService = adminJobService;
    }

    @GetMapping
    @Operation(summary = "Danh sách tin tuyển dụng toàn hệ thống (lọc theo trạng thái & từ khóa)")
    public ApiResponse<List<AdminJobResponse>> listJobs(
            @RequestParam(value = "status", required = false) String status,
            @RequestParam(value = "keyword", required = false) String keyword
    ) {
        return ApiResponse.ok(adminJobService.listJobs(status, keyword));
    }

    @PatchMapping("/{id}/moderate")
    @Operation(summary = "Kiểm duyệt tin (APPROVE, REJECT, HIDE, UNHIDE — bắt buộc nhập lý do khi REJECT hoặc HIDE)")
    public ApiResponse<AdminJobResponse> moderateJob(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id,
            @Valid @RequestBody ModerateJobRequest request,
            HttpServletRequest httpRequest
    ) {
        return ApiResponse.ok(
                adminJobService.moderateJob(principal.getId(), id, request, AuditLogService.extractClientIp(httpRequest)),
                "Đã cập nhật trạng thái kiểm duyệt tin tuyển dụng."
        );
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Xóa mềm tin tuyển dụng (chuyển vào Thùng rác 30 ngày, thông báo NTD & ghi Audit Log)")
    public ApiResponse<Void> deleteJob(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id,
            @RequestParam(value = "reason", required = false) String reason,
            HttpServletRequest httpRequest
    ) {
        adminJobService.deleteJob(principal.getId(), id, reason, AuditLogService.extractClientIp(httpRequest));
        return ApiResponse.ok(null, "Đã chuyển tin tuyển dụng vào Thùng rác (lưu giữ 30 ngày).");
    }
}
