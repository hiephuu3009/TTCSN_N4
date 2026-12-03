package com.jobweb.modules.notification.service;

import com.jobweb.common.AppException;
import com.jobweb.modules.notification.dto.NotificationListResponse;
import com.jobweb.modules.notification.dto.NotificationResponse;
import com.jobweb.modules.notification.entity.Notification;
import com.jobweb.modules.notification.repository.NotificationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.Objects;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    @Transactional(readOnly = true)
    public NotificationListResponse getMyNotifications(Long userId) {
        List<NotificationResponse> items = notificationRepository
                .findTop50ByUserIdOrderByCreatedAtDescIdDesc(userId)
                .stream()
                .map(this::toResponse)
                .toList();
        long unreadCount = notificationRepository.countByUserIdAndReadFalse(userId);
        return new NotificationListResponse(items, unreadCount);
    }

    @Transactional
    public Map<String, Object> markAllRead(Long userId) {
        int updated = notificationRepository.markAllReadByUserId(userId);
        return Map.of(
                "updatedCount", updated,
                "unreadCount", 0L
        );
    }

    @Transactional
    public NotificationResponse markAsRead(Long userId, Long notificationId) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy thông báo."));
        if (!Objects.equals(notification.getUserId(), userId)) {
            throw AppException.forbidden("Bạn không có quyền thao tác trên thông báo của người dùng khác.");
        }
        if (!notification.isRead()) {
            notification.setRead(true);
            notification = notificationRepository.save(notification);
        }
        return toResponse(notification);
    }

    private NotificationResponse toResponse(Notification n) {
        return new NotificationResponse(
                n.getId(),
                n.getType(),
                n.getTitle(),
                n.getContent(),
                n.getReferenceUrl(),
                n.isRead(),
                n.getCreatedAt()
        );
    }
}
