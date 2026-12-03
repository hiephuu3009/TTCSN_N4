package com.jobweb.modules.admin.dto;

import java.time.LocalDateTime;

public record TrashItemResponse(
        String type,
        Long id,
        String title,
        String subtitle,
        Long ownerId,
        String ownerLabel,
        LocalDateTime deletedAt,
        LocalDateTime expiresAt,
        long daysRemaining
) {
}
