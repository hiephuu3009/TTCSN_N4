package com.jobweb.modules.application.dto;

import java.time.LocalDateTime;
import java.util.Map;

public record ApplicationResponse(
        Long id,
        Long jobId,
        String jobTitle,
        Long companyId,
        String companyName,
        Long seekerId,
        Long cvId,
        Map<String, Object> cvSnapshot,
        String coverLetter,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
