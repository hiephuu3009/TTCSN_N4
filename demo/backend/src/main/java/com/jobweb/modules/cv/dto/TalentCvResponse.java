package com.jobweb.modules.cv.dto;

import java.time.LocalDateTime;

public record TalentCvResponse(
        Long cvId,
        Long seekerId,
        String seekerName,
        String seekerEmail,
        String seekerPhone,
        String seekerAddress,
        String seekerAvatarUrl,
        String title,
        String cvType,
        String templateCode,
        CvContent content,
        String fileUrl,
        String fileName,
        LocalDateTime updatedAt
) {
}
