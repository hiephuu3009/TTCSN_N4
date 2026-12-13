package com.jobweb.modules.job.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record JobCardResponse(
        Long id,
        String title,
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
        int quantity,
        int hiredCount,
        int remainingQuantity,
        boolean filled,
        BigDecimal salaryMin,
        BigDecimal salaryMax,
        LocalDate deadline,
        boolean expired,
        long viewCount,
        LocalDateTime createdAt
) {
}
