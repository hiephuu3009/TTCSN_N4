package com.jobweb.modules.admin.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.modules.admin.dto.TrashItemResponse;
import com.jobweb.modules.admin.service.AuditLogService;
import com.jobweb.modules.admin.service.TrashService;
import com.jobweb.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/trash")
@PreAuthorize("isAuthenticated()")
@Tag(name = "Trash (30-Day Retention)", description = "Thùng rác phân quyền lưu giữ 30 ngày cho Seeker, Employer và Admin (FR10)")
public class TrashController {

    private final TrashService trashService;

    public TrashController(TrashService trashService) {
        this.trashService = trashService;
    }

    @GetMapping
    @Operation(summary = "Danh sách mục đã xóa mềm trong Thùng rác theo quyền tài khoản hiện tại")
    public ApiResponse<List<TrashItemResponse>> listTrash(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestParam(value = "type", required = false) String type
    ) {
        return ApiResponse.ok(trashService.listTrash(principal.getId(), principal.getRole(), type));
    }

    @PostMapping("/{type}/{id}/restore")
    @Operation(summary = "Khôi phục bản ghi từ Thùng rác (kiểm tra ràng buộc khóa ngoại & email/SĐT trùng)")
    public ApiResponse<Map<String, Object>> restoreItem(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String type,
            @PathVariable Long id,
            HttpServletRequest httpRequest
    ) {
        Map<String, Object> result = trashService.restoreItem(
                principal.getId(), principal.getRole(), type, id, AuditLogService.extractClientIp(httpRequest)
        );
        return ApiResponse.ok(result, "Đã khôi phục dữ liệu thành công.");
    }

    @DeleteMapping("/{type}/{id}")
    @Operation(summary = "Xóa vĩnh viễn bản ghi khỏi Thùng rác kèm dọn tệp vật lý")
    public ApiResponse<Void> purgeItem(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String type,
            @PathVariable Long id,
            HttpServletRequest httpRequest
    ) {
        trashService.purgeItem(
                principal.getId(), principal.getRole(), type, id, AuditLogService.extractClientIp(httpRequest)
        );
        return ApiResponse.ok(null, "Đã xóa vĩnh viễn dữ liệu.");
    }
}
