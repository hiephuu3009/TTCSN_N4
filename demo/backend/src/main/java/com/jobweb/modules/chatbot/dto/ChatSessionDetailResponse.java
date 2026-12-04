package com.jobweb.modules.chatbot.dto;

import java.time.LocalDateTime;
import java.util.List;

public record ChatSessionDetailResponse(
        String id,
        String title,
        String locale,
        LocalDateTime createdAt,
        LocalDateTime updatedAt,
        List<ChatMessageItemResponse> messages
) {
}
