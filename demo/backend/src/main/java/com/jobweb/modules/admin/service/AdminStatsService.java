package com.jobweb.modules.admin.service;

import com.jobweb.common.AppException;
import com.jobweb.modules.admin.dto.AdminStatsQuery;
import com.jobweb.modules.admin.dto.AdminStatsResponse;
import com.jobweb.modules.admin.dto.AdminStatsResponse.DetailedDailyPoint;
import com.jobweb.modules.admin.dto.AdminStatsResponse.DetailedMonthlyPoint;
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
import com.jobweb.modules.user.entity.UserStatus;
import com.jobweb.modules.user.entity.VerificationStatus;
import com.jobweb.modules.user.repository.EmployerProfileRepository;
import com.jobweb.modules.user.repository.UserRepository;
import org.springframework.context.MessageSource;
import org.springframework.context.i18n.LocaleContextHolder;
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
import java.util.Set;
import java.util.stream.Collectors;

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
    private final MessageSource messageSource;

    public AdminStatsService(
            UserRepository userRepository,
            EmployerProfileRepository employerProfileRepository,
            JobRepository jobRepository,
            ApplicationRepository applicationRepository,
            MessageSource messageSource
    ) {
        this.userRepository = userRepository;
        this.employerProfileRepository = employerProfileRepository;
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
        this.messageSource = messageSource;
    }

    @Transactional(readOnly = true)
    public AdminStatsResponse getStats(AdminStatsQuery query) {
        DateRange range = resolveDateRange(query.period(), query.fromDate(), query.toDate());
        boolean daily = query.granularity() == AdminStatsQuery.Granularity.DAY;
        if (daily && range.toDate().toEpochDay() - range.fromDate().toEpochDay() >= 3660) {
            String error = msg("stats.daily.range", "Chọn tối đa 3660 ngày.", LocaleContextHolder.getLocale());
            throw AppException.badRequest(error, Map.of("toDate", error));
        }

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

        LocalDate today = LocalDate.now(ZONE);
        Set<Long> activeEmployerIds = allUsers.stream()
                .filter(u -> u.getRole() == Role.EMPLOYER && u.getStatus() == UserStatus.ACTIVE)
                .map(User::getId)
                .collect(Collectors.toSet());
        long activeOpenJobs = jobsInRange.stream()
                .filter(j -> j.getStatus() == JobStatus.APPROVED)
                .filter(j -> j.getDeadline() == null || !j.getDeadline().isBefore(today))
                .filter(j -> activeEmployerIds.contains(j.getEmployerId()))
                .count();

        long totalApps = appsInRange.size();
        long acceptedApps = appsInRange.stream().filter(a -> a.getStatus() == ApplicationStatus.ACCEPTED || a.getStatus() == ApplicationStatus.HIRED).count();
        long interviewApps = appsInRange.stream().filter(a -> a.getStatus() == ApplicationStatus.INTERVIEW).count();
        long rejectedApps = appsInRange.stream().filter(a -> a.getStatus() == ApplicationStatus.REJECTED).count();

        double acceptRate = totalApps == 0 ? 0.0 : round1(((acceptedApps + interviewApps) * 100.0) / totalApps);
        double interviewRate = totalApps == 0 ? 0.0 : round1((interviewApps * 100.0) / totalApps);
        double activeJobRate = jobsInRange.isEmpty() ? 0.0 : round1((activeOpenJobs * 100.0) / jobsInRange.size());
        double avgAppsPerJob = jobsInRange.isEmpty() ? 0.0 : round1((double) totalApps / jobsInRange.size());

        // Keep the existing 12-month API series independent of the daily filter.
        YearMonth endMonth = YearMonth.from(range.toDate());
        Map<YearMonth, Counts> months = new LinkedHashMap<>();
        for (int i = 11; i >= 0; i--) {
            months.put(endMonth.minusMonths(i), new Counts());
        }
        Map<LocalDate, Counts> days = new LinkedHashMap<>();
        if (daily) {
            range.fromDate().datesUntil(range.toDate()).forEach(date -> days.put(date, new Counts()));
            days.put(range.toDate(), new Counts());
        }
        for (User user : allUsers) {
            if (user.getCreatedAt() == null) continue;
            LocalDate date = user.getCreatedAt().toLocalDate();
            Counts month = months.get(YearMonth.from(date));
            if (month != null) month.add(user);
            Counts day = days.get(date);
            if (day != null) day.add(user);
        }
        for (Job job : allJobs) {
            if (job.getCreatedAt() == null) continue;
            LocalDate date = job.getCreatedAt().toLocalDate();
            Counts month = months.get(YearMonth.from(date));
            if (month != null) month.add(job);
            Counts day = days.get(date);
            if (day != null) day.add(job);
        }
        for (Application app : allApps) {
            if (app.getCreatedAt() == null) continue;
            LocalDate date = app.getCreatedAt().toLocalDate();
            Counts month = months.get(YearMonth.from(date));
            if (month != null) month.add(app);
            Counts day = days.get(date);
            if (day != null) day.add(app);
        }
        List<MonthlyMetricPoint> monthlySeries = new ArrayList<>();
        months.forEach((month, c) -> monthlySeries.add(new MonthlyMetricPoint(
                month.format(MONTH_LABEL), c.jobs, c.apps, c.users)));
        List<DetailedMonthlyPoint> detailedMonthlySeries = new ArrayList<>();
        YearMonth firstMonth = "THIS_YEAR".equals(range.period())
                ? YearMonth.from(range.fromDate()) : endMonth.minusMonths(11);
        for (int i = 0; i < 12; i++) {
            YearMonth month = firstMonth.plusMonths(i);
            Counts c = months.getOrDefault(month, new Counts());
            detailedMonthlySeries.add(new DetailedMonthlyPoint(month.format(MONTH_LABEL),
                    c.seekers, c.employers, c.jobs, c.approved, c.apps, c.accepted, c.interviews));
        }
        List<DetailedDailyPoint> detailedDailySeries = new ArrayList<>();
        days.forEach((date, c) -> detailedDailySeries.add(new DetailedDailyPoint(date, c.users,
                c.seekers, c.employers, c.jobs, c.approved, c.apps, c.accepted, c.interviews)));

        // Job status breakdown
        Locale locale = LocaleContextHolder.getLocale();
        List<StatusSlice> userRoleBreakdown = List.of(
                new StatusSlice("SEEKER", msg("stats.role.SEEKER", "Người tìm việc", locale), totalSeekers),
                new StatusSlice("EMPLOYER", msg("stats.role.EMPLOYER", "Nhà tuyển dụng", locale), totalEmployers)
        );
        Map<JobStatus, Long> jobCounts = new EnumMap<>(JobStatus.class);
        for (JobStatus st : JobStatus.values()) jobCounts.put(st, 0L);
        for (Job j : jobsInRange) jobCounts.merge(j.getStatus(), 1L, Long::sum);
        List<StatusSlice> jobBreakdown = new ArrayList<>();
        for (JobStatus st : List.of(JobStatus.APPROVED, JobStatus.PENDING, JobStatus.CLOSED, JobStatus.HIDDEN, JobStatus.REJECTED, JobStatus.DRAFT)) {
            String label = msg("job.status." + st.name(), JOB_LABELS.getOrDefault(st, st.name()), locale);
            jobBreakdown.add(new StatusSlice(st.name(), label, jobCounts.getOrDefault(st, 0L)));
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
                ApplicationStatus.HIRED,
                ApplicationStatus.WITHDRAWN
        )) {
            String label = msg("app.status." + st.name(), APP_LABELS.getOrDefault(st, st.name()), locale);
            appBreakdown.add(new StatusSlice(st.name(), label, appCounts.getOrDefault(st, 0L)));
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
                appBreakdown,
                activeOpenJobs,
                activeJobRate,
                avgAppsPerJob,
                detailedMonthlySeries,
                detailedDailySeries,
                userRoleBreakdown
        );
    }

    @Transactional(readOnly = true)
    public byte[] exportStatsCsv(AdminStatsQuery query) {
        AdminStatsResponse stats = getStats(query);
        Locale locale = LocaleContextHolder.getLocale();

        StringBuilder sb = new StringBuilder();
        sb.append(msg("stats.csv.title", "BÁO CÁO THỐNG KÊ HỆ THỐNG JOBWEB", locale)).append("\r\n");
        sb.append(msg("stats.csv.period", "Kỳ thống kê", locale)).append(',').append(csvCell(stats.period())).append("\r\n");
        sb.append(msg("stats.csv.fromDate", "Từ ngày", locale)).append(',').append(stats.fromDate())
                .append(',').append(msg("stats.csv.toDate", "Đến ngày", locale)).append(',').append(stats.toDate()).append("\r\n\r\n");

        sb.append(msg("stats.csv.section.kpi", "1. CHỈ SỐ TỔNG QUAN (KPI)", locale)).append("\r\n");
        sb.append(msg("stats.csv.header.metric", "Chỉ tiêu,Giá trị", locale)).append("\r\n");
        sb.append(csvCell(msg("stats.csv.kpi.totalUsers", "Tổng tài khoản mới", locale))).append(',').append(stats.totalUsers()).append("\r\n");
        sb.append(csvCell(msg("stats.csv.kpi.totalSeekers", "Ứng viên", locale))).append(',').append(stats.totalSeekers()).append("\r\n");
        sb.append(csvCell(msg("stats.csv.kpi.totalEmployers", "Nhà tuyển dụng", locale))).append(',').append(stats.totalEmployers()).append("\r\n");
        sb.append(csvCell(msg("stats.csv.kpi.verifiedEmployers", "Nhà tuyển dụng đã xác minh", locale))).append(',').append(stats.verifiedEmployers()).append("\r\n");
        sb.append(csvCell(msg("stats.csv.kpi.totalJobs", "Tổng tin tuyển dụng", locale))).append(',').append(stats.totalJobs()).append("\r\n");
        sb.append(csvCell(msg("stats.csv.kpi.approvedJobs", "Tin đang tuyển (APPROVED)", locale))).append(',').append(stats.approvedJobs()).append("\r\n");
        sb.append(csvCell(msg("stats.csv.kpi.pendingJobs", "Tin chờ duyệt (PENDING)", locale))).append(',').append(stats.pendingJobs()).append("\r\n");
        sb.append(csvCell(msg("stats.csv.kpi.totalApplications", "Tổng hồ sơ ứng tuyển", locale))).append(',').append(stats.totalApplications()).append("\r\n");
        sb.append(csvCell(msg("stats.csv.kpi.acceptedApplications", "Hồ sơ phù hợp (ACCEPTED)", locale))).append(',').append(stats.acceptedApplications()).append("\r\n");
        sb.append(csvCell(msg("stats.csv.kpi.interviewApplications", "Hồ sơ mời phỏng vấn (INTERVIEW)", locale))).append(',').append(stats.interviewApplications()).append("\r\n");
        sb.append(csvCell(msg("stats.csv.kpi.rejectedApplications", "Hồ sơ từ chối (REJECTED)", locale))).append(',').append(stats.rejectedApplications()).append("\r\n");
        sb.append(csvCell(msg("stats.csv.kpi.acceptRate", "Tỷ lệ tiếp nhận / phù hợp (%)", locale))).append(',').append(stats.acceptRatePercent()).append("%\r\n");
        sb.append(csvCell(msg("stats.csv.kpi.interviewRate", "Tỷ lệ mời phỏng vấn (%)", locale))).append(',').append(stats.interviewRatePercent()).append("%\r\n\r\n");

        if (!stats.detailedDailySeries().isEmpty()) {
            sb.append(msg("stats.csv.section.daily", "2. DAILY ACTIVITY", locale)).append("\r\n");
            sb.append(msg("stats.csv.header.daily", "Date,Users,Seekers,Employers,Jobs,Approved,Applications,Accepted,Interviews", locale)).append("\r\n");
            for (DetailedDailyPoint p : stats.detailedDailySeries()) {
                sb.append(p.date()).append(',').append(p.totalUsers()).append(',').append(p.seekers())
                        .append(',').append(p.employers()).append(',').append(p.totalJobs())
                        .append(',').append(p.approvedJobs()).append(',').append(p.totalApplications())
                        .append(',').append(p.acceptedApplications()).append(',').append(p.interviewApplications())
                        .append("\r\n");
            }
        } else {
            sb.append(msg("stats.csv.section.monthly", "2. SỐ LIỆU THEO 12 THÁNG", locale)).append("\r\n");
            sb.append(msg("stats.csv.header.monthly", "Tháng,Tin tuyển dụng,Hồ sơ ứng tuyển,Người dùng mới", locale)).append("\r\n");
            for (MonthlyMetricPoint p : stats.monthlySeries()) {
                sb.append(csvCell(p.month())).append(',')
                        .append(p.jobs()).append(',')
                        .append(p.applications()).append(',')
                        .append(p.users()).append("\r\n");
            }
        }

        sb.append("\r\n").append(msg("stats.csv.section.jobStatus", "3. CƠ CẤU TRẠNG THÁI TIN TUYỂN DỤNG", locale)).append("\r\n");
        sb.append(msg("stats.csv.header.status", "Mã trạng thái,Tên trạng thái,Số lượng", locale)).append("\r\n");
        for (StatusSlice s : stats.jobStatusBreakdown()) {
            sb.append(csvCell(s.code())).append(',').append(csvCell(s.label())).append(',').append(s.count()).append("\r\n");
        }

        sb.append("\r\n").append(msg("stats.csv.section.appStatus", "4. CƠ CẤU TRẠNG THÁI HỒ SƠ ỨNG TUYỂN", locale)).append("\r\n");
        sb.append(msg("stats.csv.header.status", "Mã trạng thái,Tên trạng thái,Số lượng", locale)).append("\r\n");
        for (StatusSlice s : stats.applicationStatusBreakdown()) {
            sb.append(csvCell(s.code())).append(',').append(csvCell(s.label())).append(',').append(s.count()).append("\r\n");
        }

        byte[] contentBytes = sb.toString().getBytes(StandardCharsets.UTF_8);
        byte[] withBom = new byte[UTF8_BOM.length + contentBytes.length];
        System.arraycopy(UTF8_BOM, 0, withBom, 0, UTF8_BOM.length);
        System.arraycopy(contentBytes, 0, withBom, UTF8_BOM.length, contentBytes.length);
        return withBom;
    }

    private String msg(String code, String fallback, Locale locale) {
        return messageSource.getMessage(code, null, fallback, locale);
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
            case "TODAY" -> new DateRange(today, today, "TODAY");
            case "7D" -> new DateRange(today.minusDays(6), today, "7D");
            case "30D" -> new DateRange(today.minusDays(29), today, "30D");
            case "90D" -> new DateRange(today.minusDays(89), today, "90D");
            case "THIS_MONTH" -> new DateRange(today.withDayOfMonth(1), today, "THIS_MONTH");
            case "THIS_QUARTER" -> {
                int qStartMonth = ((today.getMonthValue() - 1) / 3) * 3 + 1;
                yield new DateRange(LocalDate.of(today.getYear(), qStartMonth, 1), today, "THIS_QUARTER");
            }
            case "THIS_YEAR" -> new DateRange(LocalDate.of(today.getYear(), 1, 1), today, "THIS_YEAR");
            case "LAST_YEAR" -> new DateRange(LocalDate.of(today.getYear() - 1, 1, 1), LocalDate.of(today.getYear() - 1, 12, 31), "LAST_YEAR");
            case "ALL" -> new DateRange(LocalDate.of(2020, 1, 1), today, "ALL");
            case "12M" -> new DateRange(today.minusMonths(11).withDayOfMonth(1), today, "12M");
            default -> throw AppException.badRequest(
                    "Kỳ thống kê không hợp lệ.",
                    Map.of("period", "Chỉ hỗ trợ TODAY, 7D, 30D, 90D, 12M, THIS_MONTH, THIS_QUARTER, THIS_YEAR, LAST_YEAR hoặc ALL.")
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

    private static final class Counts {
        long users, seekers, employers, jobs, approved, apps, accepted, interviews;

        void add(User user) {
            users++;
            if (user.getRole() == Role.SEEKER) seekers++;
            if (user.getRole() == Role.EMPLOYER) employers++;
        }

        void add(Job job) {
            jobs++;
            if (job.getStatus() == JobStatus.APPROVED) approved++;
        }

        void add(Application app) {
            apps++;
            if (app.getStatus() == ApplicationStatus.ACCEPTED || app.getStatus() == ApplicationStatus.HIRED) accepted++;
            if (app.getStatus() == ApplicationStatus.INTERVIEW) interviews++;
        }
    }

    private record DateRange(LocalDate fromDate, LocalDate toDate, String period) {
    }
}
