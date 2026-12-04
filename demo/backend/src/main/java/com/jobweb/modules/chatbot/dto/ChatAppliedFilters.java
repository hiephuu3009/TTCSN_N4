package com.jobweb.modules.chatbot.dto;

public record ChatAppliedFilters(
        String keyword,
        String location,
        String industry,
        String workType,
        String experienceReq,
        String salaryText,
        String sort,
        long totalMatches
) {
}
