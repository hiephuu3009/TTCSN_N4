package com.jobweb.modules.admin.dto;

public record AdminDeleteUserResponse(
        Long userId,
        String username,
        String role,
        long relatedJobsCount,
        long relatedApplicationsCount,
        long relatedCvsCount,
        String warningMessage
) {
}
