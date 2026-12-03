package com.jobweb.modules.cv.dto;

import java.time.LocalDateTime;

public record CvResponse(
        Long id,
        Long seekerId,
        String title,
        String cvType,
        String templateCode,
        CvContent content,
        String fileUrl,
        String fileName,
        boolean isDefault,
        boolean isPublic,
        long activeApplicationCount,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
