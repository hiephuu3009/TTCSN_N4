package com.jobweb.modules.admin.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

public record AdminUserResponse(
        Long id,
        String username,
        String email,
        String phone,
        LocalDate dob,
        String gender,
        String role,
        String status,
        String fullName,
        String companyName,
        String taxCode,
        String representative,
        String verificationStatus,
        String address,
        long relatedJobsCount,
        long relatedApplicationsCount,
        long relatedCvsCount,
        LocalDateTime createdAt
) {
}
