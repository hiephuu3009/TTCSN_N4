package com.jobweb.modules.job.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record JobDetailResponse(
        Long id,
        String title,
        String status,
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
        String description,
        String requirements,
        String benefits,
        LocalDate deadline,
        boolean expired,
        long viewCount,
        LocalDateTime createdAt,
        boolean viewerIsOwner,
        boolean saved,
        boolean alreadyApplied,
        CompanySummary company
) {

    public record CompanySummary(
            Long id,
            String companyName,
            String logoUrl,
            String industryName,
            String companySize,
            String address,
            String website,
            boolean verified
    ) {
    }
}
