package com.jobweb.modules.admin.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.modules.admin.dto.AdminCategoryResponse;
import com.jobweb.modules.admin.dto.SaveCategoryRequest;
import com.jobweb.modules.admin.service.AdminCategoryService;
import com.jobweb.modules.admin.service.AuditLogService;
import com.jobweb.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/categories")
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin Categories", description = "Quản lý danh mục động: Ngành nghề, Địa điểm, Hình thức, Cấp bậc (FR9)")
public class AdminCategoryController {

    private final AdminCategoryService adminCategoryService;

    public AdminCategoryController(AdminCategoryService adminCategoryService) {
        this.adminCategoryService = adminCategoryService;
    }

    @GetMapping
    @Operation(summary = "Danh sách danh mục động (lọc theo type và keyword)")
    public ApiResponse<List<AdminCategoryResponse>> listCategories(
            @RequestParam(value = "type", required = false) String type,
            @RequestParam(value = "keyword", required = false) String keyword
    ) {
        return ApiResponse.ok(adminCategoryService.listCategories(type, keyword));
    }

    @PostMapping
    @Operation(summary = "Thêm mới danh mục động")
    public ResponseEntity<ApiResponse<AdminCategoryResponse>> createCategory(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody SaveCategoryRequest request,
            HttpServletRequest httpRequest
    ) {
        AdminCategoryResponse created = adminCategoryService.createCategory(
                principal.getId(), request, AuditLogService.extractClientIp(httpRequest)
        );
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok(created, "Đã thêm danh mục mới thành công."));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Cập nhật danh mục động")
    public ApiResponse<AdminCategoryResponse> updateCategory(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id,
            @Valid @RequestBody SaveCategoryRequest request,
            HttpServletRequest httpRequest
    ) {
        return ApiResponse.ok(
                adminCategoryService.updateCategory(principal.getId(), id, request, AuditLogService.extractClientIp(httpRequest)),
                "Đã cập nhật danh mục thành công."
        );
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Xóa danh mục động")
    public ApiResponse<Void> deleteCategory(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id,
            HttpServletRequest httpRequest
    ) {
        adminCategoryService.deleteCategory(principal.getId(), id, AuditLogService.extractClientIp(httpRequest));
        return ApiResponse.ok(null, "Đã xóa danh mục.");
    }
}
