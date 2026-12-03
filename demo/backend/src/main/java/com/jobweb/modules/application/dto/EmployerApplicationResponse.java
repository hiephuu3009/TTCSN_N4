package com.jobweb.modules.application.dto;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

public record EmployerApplicationResponse(
        Long id,
        Long jobId,
        String jobTitle,
        String jobStatus,
        boolean jobDeleted,
        Long seekerId,
        String seekerName,
        String seekerEmail,
        String seekerPhone,
        String seekerAvatarUrl,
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
