package com.jobweb.modules.application.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record SeekerApplicationSummaryResponse(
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
        String cvTitle,
        String cvType,
        String status,
        String employerFeedback,
        LocalDateTime interviewTime,
        String interviewLocation,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
