package com.jobweb.modules.notification.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.modules.notification.dto.NotificationListResponse;
import com.jobweb.modules.notification.dto.NotificationResponse;
import com.jobweb.modules.notification.service.NotificationService;
import com.jobweb.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/notifications")
@PreAuthorize("isAuthenticated()")
@Tag(name = "Notifications", description = "Hộp thông báo trong ứng dụng (FR7)")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @GetMapping
    @Operation(summary = "Lấy danh sách thông báo của người dùng hiện tại kèm số lượng chưa đọc")
    public ApiResponse<NotificationListResponse> getMyNotifications(
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return ApiResponse.ok(notificationService.getMyNotifications(principal.getId()));
    }

    @PatchMapping("/read-all")
    @Operation(summary = "Đánh dấu tất cả thông báo là đã đọc")
    public ApiResponse<Map<String, Object>> markAllRead(
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return ApiResponse.ok(
                notificationService.markAllRead(principal.getId()),
                "Đã đánh dấu tất cả thông báo là đã đọc."
        );
    }

    @PatchMapping("/{id}/read")
    @Operation(summary = "Đánh dấu một thông báo là đã đọc")
    public ApiResponse<NotificationResponse> markAsRead(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id
    ) {
        return ApiResponse.ok(notificationService.markAsRead(principal.getId(), id));
    }
}
