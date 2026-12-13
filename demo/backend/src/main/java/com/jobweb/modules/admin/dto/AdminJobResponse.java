package com.jobweb.modules.admin.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record AdminJobResponse(
        Long id,
        Long employerId,
        String companyName,
        String employerVerificationStatus,
        String employerAccountStatus,
        Long industryId,
        String industryName,
        String title,
        String location,
        String workType,
        String level,
        String experienceReq,
        Integer quantity,
        int hiredCount,
        int remainingQuantity,
        boolean filled,
        BigDecimal salaryMin,
        BigDecimal salaryMax,
        String description,
        String requirements,
        String benefits,
        LocalDate deadline,
        String status,
        String moderationReason,
        long viewCount,
        long applicationCount,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
