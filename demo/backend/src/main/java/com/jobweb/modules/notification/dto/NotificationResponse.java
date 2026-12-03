package com.jobweb.modules.notification.dto;

import java.time.LocalDateTime;

public record NotificationResponse(
        Long id,
        String type,
        String title,
        String content,
        String referenceUrl,
        boolean read,
        LocalDateTime createdAt
) {
}
