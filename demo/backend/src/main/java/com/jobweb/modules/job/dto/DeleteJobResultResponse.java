package com.jobweb.modules.job.dto;

public record DeleteJobResultResponse(
        Long id,
        String action,
        String status,
        long applicationCount
) {
}
