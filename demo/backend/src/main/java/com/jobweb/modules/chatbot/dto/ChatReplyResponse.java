package com.jobweb.modules.chatbot.dto;

import com.jobweb.modules.job.dto.JobCardResponse;

import java.util.List;

public record ChatReplyResponse(
        String sessionId,
        String reply,
        String modelUsed,
        boolean fallbackUsed,
        long latencyMs,
        List<JobCardResponse> jobs,
        ChatAppliedFilters appliedFilters,
        List<String> suggestedPrompts
) {
}
