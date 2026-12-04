package com.jobweb.modules.chatbot.dto;

import com.jobweb.modules.job.dto.JobCardResponse;

import java.time.LocalDateTime;
import java.util.List;

public record ChatMessageItemResponse(
        Long id,
        String role,
        String content,
        String modelUsed,
        boolean fallbackUsed,
        Integer latencyMs,
        List<JobCardResponse> jobs,
        ChatAppliedFilters appliedFilters,
        List<String> suggestedPrompts,
        LocalDateTime createdAt
) {
}
