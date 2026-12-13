package com.jobweb.modules.job.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record EmployerJobResponse(
        Long id,
        String title,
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
        String status,
        String moderationReason,
        long viewCount,
        long applicationCount,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
