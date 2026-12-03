package com.jobweb.modules.admin.dto;

import java.time.LocalDate;
import java.util.List;

public record AdminStatsResponse(
        LocalDate fromDate,
        LocalDate toDate,
        String period,
        long totalUsers,
        long totalSeekers,
        long totalEmployers,
        long verifiedEmployers,
        long totalJobs,
        long approvedJobs,
        long pendingJobs,
        long totalApplications,
        long acceptedApplications,
        long interviewApplications,
        long rejectedApplications,
        double acceptRatePercent,
        double interviewRatePercent,
        List<MonthlyMetricPoint> monthlySeries,
        List<StatusSlice> jobStatusBreakdown,
        List<StatusSlice> applicationStatusBreakdown
) {
    public record MonthlyMetricPoint(
            String month,
            long jobs,
            long applications,
            long users
    ) {
    }

    public record StatusSlice(
            String code,
            String label,
            long count
    ) {
    }
}
