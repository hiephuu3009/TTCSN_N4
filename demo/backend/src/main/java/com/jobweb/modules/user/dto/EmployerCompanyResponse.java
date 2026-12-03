package com.jobweb.modules.user.dto;

import java.util.List;

public record EmployerCompanyResponse(
        Long userId,
        String username,
        String email,
        String phone,
        String companyName,
        String taxCode,
        String representative,
        Long industryId,
        String industryName,
        String companySize,
        String contactEmail,
        String contactPhone,
        String address,
        String website,
        String logoUrl,
        String description,
        String verificationStatus,
        List<IndustryOption> industries
) {
    public record IndustryOption(Long id, String name) {
    }
}
