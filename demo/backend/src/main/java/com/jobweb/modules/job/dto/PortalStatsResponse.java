package com.jobweb.modules.job.dto;

/**
 * Số liệu thật hiển thị trên Hero banner của Cổng việc làm.
 */
public record PortalStatsResponse(
        long openJobs,
        long hiringCompanies,
        long newJobsLast7Days,
        long activeIndustries
) {
}
