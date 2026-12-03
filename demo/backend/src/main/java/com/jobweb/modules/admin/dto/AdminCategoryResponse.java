package com.jobweb.modules.admin.dto;

import java.time.LocalDateTime;

public record AdminCategoryResponse(
        Long id,
        String type,
        String name,
        String slug,
        boolean active,
        LocalDateTime createdAt
) {
}
