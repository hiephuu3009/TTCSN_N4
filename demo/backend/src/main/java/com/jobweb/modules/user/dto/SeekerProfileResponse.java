package com.jobweb.modules.user.dto;

import java.time.LocalDate;

public record SeekerProfileResponse(
        Long userId,
        String username,
        String email,
        String phone,
        String fullName,
        LocalDate dob,
        String gender,
        String address,
        String avatarUrl,
        String educationSummary,
        String experienceSummary
) {
}
