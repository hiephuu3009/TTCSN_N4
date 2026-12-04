package com.jobweb.modules.auth.dto;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record AuthUserResponse(
        Long id,
        String username,
        String email,
        String phone,
        String role,
        String status,
        String fullName,
        String companyName,
        String verificationStatus,
        String avatarUrl
) {
}
