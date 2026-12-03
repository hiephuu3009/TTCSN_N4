package com.jobweb.modules.application.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

public record SeekerApplicationDetailResponse(
        Long id,
        Long jobId,
        String jobTitle,
        String jobStatus,
        boolean jobDeleted,
        Long companyId,
        String companyName,
        String companyLogoUrl,
        String location,
        BigDecimal salaryMin,
        BigDecimal salaryMax,
        LocalDate deadline,
        Long cvId,
        String cvTitle,
        String cvType,
        Map<String, Object> cvSnapshot,
        String coverLetter,
        String status,
        String employerFeedback,
        LocalDateTime interviewTime,
        String interviewLocation,
        List<ApplicationHistoryItemResponse> histories,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
