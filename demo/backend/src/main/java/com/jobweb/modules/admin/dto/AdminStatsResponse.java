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
        List<StatusSlice> applicationStatusBreakdown,
        long activeOpenJobs,
        double activeJobRatePercent,
        double avgApplicationsPerJob,
        List<DetailedMonthlyPoint> detailedMonthlySeries,
        List<DetailedDailyPoint> detailedDailySeries,
        List<StatusSlice> userRoleBreakdown
) {
    public record MonthlyMetricPoint(
            String month,
            long jobs,
            long applications,
            long users
    ) {
    }

    public record DetailedMonthlyPoint(
            String month,
            long seekers,
            long employers,
            long totalJobs,
            long approvedJobs,
            long totalApplications,
            long acceptedApplications,
            long interviewApplications
    ) {
    }

    public record DetailedDailyPoint(
            LocalDate date,
            long totalUsers,
            long seekers,
            long employers,
            long totalJobs,
            long approvedJobs,
            long totalApplications,
            long acceptedApplications,
            long interviewApplications
    ) {
    }

    public record StatusSlice(
            String code,
            String label,
            long count
    ) {
    }
}
