package com.jobweb.modules.application.dto;

import java.time.LocalDateTime;

public record ApplicationHistoryItemResponse(
        Long id,
        Long actorId,
        String actorName,
        String actorRole,
        String fromStatus,
        String toStatus,
        String note,
        LocalDateTime createdAt
) {
}
