package com.jobweb.modules.chatbot.dto;

import com.jobweb.modules.job.dto.JobCardResponse;

import java.util.List;

public record ChatMessageMetadata(
        List<JobCardResponse> jobs,
        ChatAppliedFilters appliedFilters,
        List<String> suggestedPrompts,
        boolean fallbackUsed
) {
}
