package com.jobweb.modules.admin.service;

import com.jobweb.common.AppException;
import com.jobweb.modules.admin.dto.AdminStatsResponse;
import com.jobweb.modules.admin.dto.AdminStatsResponse.MonthlyMetricPoint;
import com.jobweb.modules.admin.dto.AdminStatsResponse.StatusSlice;
import com.jobweb.modules.application.entity.Application;
import com.jobweb.modules.application.entity.ApplicationStatus;
import com.jobweb.modules.application.repository.ApplicationRepository;
import com.jobweb.modules.job.entity.Job;
import com.jobweb.modules.job.entity.JobStatus;
import com.jobweb.modules.job.repository.JobRepository;
import com.jobweb.modules.user.entity.EmployerProfile;
import com.jobweb.modules.user.entity.Role;
import com.jobweb.modules.user.entity.User;
import com.jobweb.modules.user.entity.VerificationStatus;
import com.jobweb.modules.user.repository.EmployerProfileRepository;
import com.jobweb.modules.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

@Service
public class AdminStatsService {

    private static final ZoneId ZONE = ZoneId.of("Asia/Ho_Chi_Minh");
    private static final DateTimeFormatter MONTH_LABEL = DateTimeFormatter.ofPattern("MM/yyyy");
    private static final byte[] UTF8_BOM = new byte[]{(byte) 0xEF, (byte) 0xBB, (byte) 0xBF};

    private static final Map<JobStatus, String> JOB_LABELS = Map.of(
            JobStatus.APPROVED, "Đang tuyển",
            JobStatus.PENDING, "Chờ duyệt",
            JobStatus.DRAFT, "Bản nháp",
            JobStatus.REJECTED, "Bị từ chối",
            JobStatus.HIDDEN, "Đang ẩn",
            JobStatus.CLOSED, "Đã đóng"
    );

    private static final Map<ApplicationStatus, String> APP_LABELS = Map.of(
            ApplicationStatus.SUBMITTED, "Đã nộp",
            ApplicationStatus.REVIEWING, "Đang xem xét",
            ApplicationStatus.ACCEPTED, "Phù hợp",
            ApplicationStatus.INTERVIEW, "Phỏng vấn",
            ApplicationStatus.REJECTED, "Từ chối",
            ApplicationStatus.WITHDRAWN, "Đã rút"
    );

    private final UserRepository userRepository;
    private final EmployerProfileRepository employerProfileRepository;
    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;

    public AdminStatsService(
            UserRepository userRepository,
            EmployerProfileRepository employerProfileRepository,
            JobRepository jobRepository,
            ApplicationRepository applicationRepository
    ) {
        this.userRepository = userRepository;
        this.employerProfileRepository = employerProfileRepository;
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
    }

    @Transactional(readOnly = true)
    public AdminStatsResponse getStats(String periodRaw, LocalDate fromDateRaw, LocalDate toDateRaw) {
        DateRange range = resolveDateRange(periodRaw, fromDateRaw, toDateRaw);

        List<User> allUsers = userRepository.findByDeletedAtIsNullOrderByCreatedAtDescIdDesc();
        List<Job> allJobs = jobRepository.findByDeletedAtIsNullOrderByUpdatedAtDescIdDesc();
        List<Application> allApps = applicationRepository.findAll();

        List<User> usersInRange = allUsers.stream()
                .filter(u -> inRange(u.getCreatedAt(), range.fromDate(), range.toDate()))
                .toList();
        List<Job> jobsInRange = allJobs.stream()
                .filter(j -> inRange(j.getCreatedAt(), range.fromDate(), range.toDate()))
                .toList();
        List<Application> appsInRange = allApps.stream()
                .filter(a -> inRange(a.getCreatedAt(), range.fromDate(), range.toDate()))
                .toList();

        long totalSeekers = usersInRange.stream().filter(u -> u.getRole() == Role.SEEKER).count();
        long totalEmployers = usersInRange.stream().filter(u -> u.getRole() == Role.EMPLOYER).count();
        List<Long> employerIdsInRange = usersInRange.stream()
                .filter(u -> u.getRole() == Role.EMPLOYER)
                .map(User::getId)
                .toList();
        long verifiedEmployers = employerIdsInRange.isEmpty()
                ? 0L
                : employerProfileRepository.findAllById(employerIdsInRange).stream()
                .filter(ep -> ep.getVerificationStatus() == VerificationStatus.VERIFIED)
                .count();

        long approvedJobs = jobsInRange.stream().filter(j -> j.getStatus() == JobStatus.APPROVED).count();
        long pendingJobs = jobsInRange.stream().filter(j -> j.getStatus() == JobStatus.PENDING).count();

        long totalApps = appsInRange.size();
        long acceptedApps = appsInRange.stream().filter(a -> a.getStatus() == ApplicationStatus.ACCEPTED).count();
        long interviewApps = appsInRange.stream().filter(a -> a.getStatus() == ApplicationStatus.INTERVIEW).count();
        long rejectedApps = appsInRange.stream().filter(a -> a.getStatus() == ApplicationStatus.REJECTED).count();

        double acceptRate = totalApps == 0 ? 0.0 : round1(((acceptedApps + interviewApps) * 100.0) / totalApps);
        double interviewRate = totalApps == 0 ? 0.0 : round1((interviewApps * 100.0) / totalApps);

        // 12-month series ending at range.toDate()
        YearMonth endMonth = YearMonth.from(range.toDate());
        Map<YearMonth, long[]> buckets = new LinkedHashMap<>();
        for (int i = 11; i >= 0; i--) {
            buckets.put(endMonth.minusMonths(i), new long[]{0L, 0L, 0L});
        }
        for (Job j : allJobs) {
            if (j.getCreatedAt() != null) {
                long[] b = buckets.get(YearMonth.from(j.getCreatedAt()));
                if (b != null) b[0]++;
            }
        }
        for (Application a : allApps) {
            if (a.getCreatedAt() != null) {
                long[] b = buckets.get(YearMonth.from(a.getCreatedAt()));
                if (b != null) b[1]++;
            }
        }
        for (User u : allUsers) {
            if (u.getCreatedAt() != null) {
                long[] b = buckets.get(YearMonth.from(u.getCreatedAt()));
                if (b != null) b[2]++;
            }
        }
        List<MonthlyMetricPoint> monthlySeries = buckets.entrySet().stream()
                .map(e -> new MonthlyMetricPoint(
                        e.getKey().format(MONTH_LABEL),
                        e.getValue()[0],
                        e.getValue()[1],
                        e.getValue()[2]
                ))
                .toList();

        // Job status breakdown
        Map<JobStatus, Long> jobCounts = new EnumMap<>(JobStatus.class);
        for (JobStatus st : JobStatus.values()) jobCounts.put(st, 0L);
        for (Job j : jobsInRange) jobCounts.merge(j.getStatus(), 1L, Long::sum);
        List<StatusSlice> jobBreakdown = new ArrayList<>();
        for (JobStatus st : List.of(JobStatus.APPROVED, JobStatus.PENDING, JobStatus.CLOSED, JobStatus.HIDDEN, JobStatus.REJECTED, JobStatus.DRAFT)) {
            jobBreakdown.add(new StatusSlice(st.name(), JOB_LABELS.getOrDefault(st, st.name()), jobCounts.getOrDefault(st, 0L)));
        }

        // Application status breakdown
        Map<ApplicationStatus, Long> appCounts = new EnumMap<>(ApplicationStatus.class);
        for (ApplicationStatus st : ApplicationStatus.values()) appCounts.put(st, 0L);
        for (Application a : appsInRange) appCounts.merge(a.getStatus(), 1L, Long::sum);
        List<StatusSlice> appBreakdown = new ArrayList<>();
        for (ApplicationStatus st : List.of(
                ApplicationStatus.SUBMITTED,
                ApplicationStatus.REVIEWING,
                ApplicationStatus.ACCEPTED,
                ApplicationStatus.INTERVIEW,
                ApplicationStatus.REJECTED,
                ApplicationStatus.WITHDRAWN
        )) {
            appBreakdown.add(new StatusSlice(st.name(), APP_LABELS.getOrDefault(st, st.name()), appCounts.getOrDefault(st, 0L)));
        }

        return new AdminStatsResponse(
                range.fromDate(),
                range.toDate(),
                range.period(),
                usersInRange.size(),
                totalSeekers,
                totalEmployers,
                verifiedEmployers,
                jobsInRange.size(),
                approvedJobs,
                pendingJobs,
                totalApps,
                acceptedApps,
                interviewApps,
                rejectedApps,
                acceptRate,
                interviewRate,
                monthlySeries,
                jobBreakdown,
                appBreakdown
        );
    }

    @Transactional(readOnly = true)
    public byte[] exportStatsCsv(String periodRaw, LocalDate fromDateRaw, LocalDate toDateRaw) {
        AdminStatsResponse stats = getStats(periodRaw, fromDateRaw, toDateRaw);

        StringBuilder sb = new StringBuilder();
        sb.append("BÁO CÁO THỐNG KÊ HỆ THỐNG JOBWEB\r\n");
        sb.append("Kỳ thống kê,").append(csvCell(stats.period())).append("\r\n");
        sb.append("Từ ngày,").append(stats.fromDate()).append(",Đến ngày,").append(stats.toDate()).append("\r\n\r\n");

        sb.append("1. CHỈ SỐ TỔNG QUAN (KPI)\r\n");
        sb.append("Chỉ tiêu,Giá trị\r\n");
        sb.append("Tổng tài khoản mới,").append(stats.totalUsers()).append("\r\n");
        sb.append("Ứng viên,").append(stats.totalSeekers()).append("\r\n");
        sb.append("Nhà tuyển dụng,").append(stats.totalEmployers()).append("\r\n");
        sb.append("Nhà tuyển dụng đã xác minh,").append(stats.verifiedEmployers()).append("\r\n");
        sb.append("Tổng tin tuyển dụng,").append(stats.totalJobs()).append("\r\n");
        sb.append("Tin đang tuyển (APPROVED),").append(stats.approvedJobs()).append("\r\n");
        sb.append("Tin chờ duyệt (PENDING),").append(stats.pendingJobs()).append("\r\n");
        sb.append("Tổng hồ sơ ứng tuyển,").append(stats.totalApplications()).append("\r\n");
        sb.append("Hồ sơ phù hợp (ACCEPTED),").append(stats.acceptedApplications()).append("\r\n");
        sb.append("Hồ sơ mời phỏng vấn (INTERVIEW),").append(stats.interviewApplications()).append("\r\n");
        sb.append("Hồ sơ từ chối (REJECTED),").append(stats.rejectedApplications()).append("\r\n");
        sb.append("Tỷ lệ tiếp nhận / phù hợp (%),").append(stats.acceptRatePercent()).append("%\r\n");
        sb.append("Tỷ lệ mời phỏng vấn (%),").append(stats.interviewRatePercent()).append("%\r\n\r\n");

        sb.append("2. SỐ LIỆU THEO 12 THÁNG\r\n");
        sb.append("Tháng,Tin tuyển dụng,Hồ sơ ứng tuyển,Người dùng mới\r\n");
        for (MonthlyMetricPoint p : stats.monthlySeries()) {
            sb.append(csvCell(p.month())).append(',')
                    .append(p.jobs()).append(',')
                    .append(p.applications()).append(',')
                    .append(p.users()).append("\r\n");
        }

        sb.append("\r\n3. CƠ CẤU TRẠNG THÁI TIN TUYỂN DỤNG\r\n");
        sb.append("Mã trạng thái,Tên trạng thái,Số lượng\r\n");
        for (StatusSlice s : stats.jobStatusBreakdown()) {
            sb.append(csvCell(s.code())).append(',').append(csvCell(s.label())).append(',').append(s.count()).append("\r\n");
        }

        sb.append("\r\n4. CƠ CẤU TRẠNG THÁI HỒ SƠ ỨNG TUYỂN\r\n");
        sb.append("Mã trạng thái,Tên trạng thái,Số lượng\r\n");
        for (StatusSlice s : stats.applicationStatusBreakdown()) {
            sb.append(csvCell(s.code())).append(',').append(csvCell(s.label())).append(',').append(s.count()).append("\r\n");
        }

        byte[] contentBytes = sb.toString().getBytes(StandardCharsets.UTF_8);
        byte[] withBom = new byte[UTF8_BOM.length + contentBytes.length];
        System.arraycopy(UTF8_BOM, 0, withBom, 0, UTF8_BOM.length);
        System.arraycopy(contentBytes, 0, withBom, UTF8_BOM.length, contentBytes.length);
        return withBom;
    }

    private DateRange resolveDateRange(String periodRaw, LocalDate fromDateRaw, LocalDate toDateRaw) {
        LocalDate today = LocalDate.now(ZONE);
        if (fromDateRaw != null || toDateRaw != null) {
            LocalDate from = fromDateRaw != null ? fromDateRaw : today.minusMonths(12);
            LocalDate to = toDateRaw != null ? toDateRaw : today;
            if (from.isAfter(to)) {
                throw AppException.badRequest(
                        "Khoảng thời gian thống kê không hợp lệ: Ngày bắt đầu không được lớn hơn ngày kết thúc.",
                        Map.of(
                                "fromDate", "Ngày bắt đầu phải nhỏ hơn hoặc bằng ngày kết thúc.",
                                "toDate", "Ngày kết thúc phải lớn hơn hoặc bằng ngày bắt đầu."
                        )
                );
            }
            return new DateRange(from, to, "CUSTOM");
        }

        String period = StringUtils.hasText(periodRaw) ? periodRaw.trim().toUpperCase(Locale.ROOT) : "12M";
        return switch (period) {
            case "7D" -> new DateRange(today.minusDays(6), today, "7D");
            case "30D" -> new DateRange(today.minusDays(29), today, "30D");
            case "90D" -> new DateRange(today.minusDays(89), today, "90D");
            case "ALL" -> new DateRange(LocalDate.of(2020, 1, 1), today, "ALL");
            case "12M" -> new DateRange(today.minusMonths(11).withDayOfMonth(1), today, "12M");
            default -> throw AppException.badRequest(
                    "Kỳ thống kê không hợp lệ.",
                    Map.of("period", "Chỉ hỗ trợ 7D, 30D, 90D, 12M hoặc ALL.")
            );
        };
    }

    private boolean inRange(LocalDateTime createdAt, LocalDate from, LocalDate to) {
        if (createdAt == null) {
            return false;
        }
        LocalDate d = createdAt.toLocalDate();
        return !d.isBefore(from) && !d.isAfter(to);
    }

    private double round1(double v) {
        return Math.round(v * 10.0) / 10.0;
    }

    private String csvCell(String value) {
        if (value == null) return "";
        String sanitized = value;
        if (!sanitized.isEmpty()) {
            char first = sanitized.charAt(0);
            if (first == '=' || first == '+' || first == '-' || first == '@' || first == '\t' || first == '\r') {
                sanitized = "'" + sanitized;
            }
        }
        String escaped = sanitized.replace("\"", "\"\"");
        if (escaped.contains(",") || escaped.contains("\"") || escaped.contains("\n") || escaped.contains("\r")) {
            return "\"" + escaped + "\"";
        }
        return escaped;
    }

    private record DateRange(LocalDate fromDate, LocalDate toDate, String period) {
    }
}
