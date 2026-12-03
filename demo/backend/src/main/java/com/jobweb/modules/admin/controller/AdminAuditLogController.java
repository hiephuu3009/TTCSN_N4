package com.jobweb.modules.admin.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.modules.admin.dto.AuditLogResponse;
import com.jobweb.modules.admin.service.AdminAuditLogService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/logs")
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin Audit Logs", description = "Tra cứu nhật ký thao tác quản trị hệ thống (FR10)")
public class AdminAuditLogController {

    private final AdminAuditLogService adminAuditLogService;

    public AdminAuditLogController(AdminAuditLogService adminAuditLogService) {
        this.adminAuditLogService = adminAuditLogService;
    }

    @GetMapping
    @Operation(summary = "Danh sách nhật ký Audit Log có tìm kiếm và phân trang")
    public ApiResponse<List<AuditLogResponse>> listLogs(
            @RequestParam(value = "keyword", required = false) String keyword,
            @RequestParam(value = "targetType", required = false) String targetType,
            @RequestParam(value = "page", defaultValue = "0") int page,
            @RequestParam(value = "size", defaultValue = "15") int size
    ) {
        AdminAuditLogService.AuditLogPageResult result = adminAuditLogService.searchLogs(keyword, targetType, page, size);
        return ApiResponse.ok(result.items(), result.meta());
    }
}
