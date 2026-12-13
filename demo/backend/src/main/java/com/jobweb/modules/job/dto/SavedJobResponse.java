package com.jobweb.modules.job.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record SavedJobResponse(
        Long jobId,
        String title,
        String status,
        Long companyId,
        String companyName,
        String companyLogoUrl,
        boolean companyVerified,
        Long industryId,
        String industryName,
        String location,
        String workType,
        String level,
        String experienceReq,
        BigDecimal salaryMin,
        BigDecimal salaryMax,
        LocalDate deadline,
        boolean expired,
        boolean filled,
        int remainingQuantity,
        boolean alreadyApplied,
        boolean canApply,
        LocalDateTime savedAt
) {
}
