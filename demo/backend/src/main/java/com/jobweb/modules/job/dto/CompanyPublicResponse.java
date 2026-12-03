package com.jobweb.modules.job.dto;

import java.util.List;

public record CompanyPublicResponse(
        Long id,
        String companyName,
        String logoUrl,
        Long industryId,
        String industryName,
        String companySize,
        String address,
        String website,
        String contactEmail,
        String contactPhone,
        String description,
        boolean verified,
        int openJobCount,
        List<JobCardResponse> openJobs
) {
}
