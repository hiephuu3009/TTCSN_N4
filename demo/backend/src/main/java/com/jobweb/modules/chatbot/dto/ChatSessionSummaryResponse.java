package com.jobweb.modules.chatbot.dto;

import java.time.LocalDateTime;

public record ChatSessionSummaryResponse(
        String id,
        String title,
        String locale,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
