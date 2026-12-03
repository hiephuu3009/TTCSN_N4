package com.jobweb.modules.admin.dto;

import java.time.LocalDateTime;

public record AuditLogResponse(
        Long id,
        Long actorId,
        String actorUsername,
        String actorName,
        String action,
        String targetType,
        Long targetId,
        String reason,
        String ipAddress,
        LocalDateTime createdAt
) {
}
