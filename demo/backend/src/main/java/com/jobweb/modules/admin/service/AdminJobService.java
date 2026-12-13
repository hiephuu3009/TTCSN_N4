package com.jobweb.modules.admin.service;

import com.jobweb.common.AppException;
import com.jobweb.modules.admin.dto.AdminJobResponse;
import com.jobweb.modules.admin.dto.ModerateJobRequest;
import com.jobweb.modules.application.repository.ApplicationRepository;
import com.jobweb.modules.job.entity.Job;
import com.jobweb.modules.job.entity.JobStatus;
import com.jobweb.modules.job.repository.JobRepository;
import com.jobweb.modules.notification.entity.Notification;
import com.jobweb.modules.notification.repository.NotificationRepository;
import com.jobweb.modules.user.entity.Category;
import com.jobweb.modules.user.entity.EmployerProfile;
import com.jobweb.modules.user.entity.User;
import com.jobweb.modules.user.repository.CategoryRepository;
import com.jobweb.modules.user.repository.EmployerProfileRepository;
import com.jobweb.modules.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class AdminJobService {

    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final EmployerProfileRepository employerProfileRepository;
    private final CategoryRepository categoryRepository;
    private final ApplicationRepository applicationRepository;
    private final NotificationRepository notificationRepository;
    private final AuditLogService auditLogService;

    public AdminJobService(
            JobRepository jobRepository,
            UserRepository userRepository,
            EmployerProfileRepository employerProfileRepository,
            CategoryRepository categoryRepository,
            ApplicationRepository applicationRepository,
            NotificationRepository notificationRepository,
            AuditLogService auditLogService
    ) {
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
        this.employerProfileRepository = employerProfileRepository;
        this.categoryRepository = categoryRepository;
        this.applicationRepository = applicationRepository;
        this.notificationRepository = notificationRepository;
        this.auditLogService = auditLogService;
    }

    @Transactional(readOnly = true)
    public List<AdminJobResponse> listJobs(String statusFilter, String keyword) {
        JobStatus parsedStatus = parseOptionalJobStatus(statusFilter);
        String kw = StringUtils.hasText(keyword) ? keyword.trim().toLowerCase(Locale.ROOT) : null;

        List<Job> jobs = jobRepository.findByDeletedAtIsNullOrderByUpdatedAtDescIdDesc();
        if (jobs.isEmpty()) {
            return List.of();
        }

        Set<Long> employerIds = jobs.stream().map(Job::getEmployerId).collect(Collectors.toSet());
        Map<Long, EmployerProfile> employerMap = employerProfileRepository.findAllById(employerIds).stream()
                .collect(Collectors.toMap(EmployerProfile::getUserId, Function.identity()));
        Map<Long, User> userMap = userRepository.findAllById(employerIds).stream()
                .collect(Collectors.toMap(User::getId, Function.identity()));

        Set<Long> industryIds = jobs.stream().map(Job::getIndustryId).filter(Objects::nonNull).collect(Collectors.toSet());
        Map<Long, Category> industryMap = industryIds.isEmpty()
                ? Collections.emptyMap()
                : categoryRepository.findAllById(industryIds).stream()
                .collect(Collectors.toMap(Category::getId, Function.identity()));

        List<Long> jobIds = jobs.stream().map(Job::getId).toList();
        Map<Long, Long> appCounts = new HashMap<>();
        for (Object[] row : applicationRepository.countGroupByJobIdIn(jobIds)) {
            appCounts.put((Long) row[0], ((Number) row[1]).longValue());
        }

        return jobs.stream()
                .filter(j -> parsedStatus == null || j.getStatus() == parsedStatus)
                .map(j -> toResponse(
                        j,
                        employerMap.get(j.getEmployerId()),
                        userMap.get(j.getEmployerId()),
                        j.getIndustryId() != null ? industryMap.get(j.getIndustryId()) : null,
                        appCounts.getOrDefault(j.getId(), 0L)
                ))
                .filter(dto -> kw == null || matchesKeyword(dto, kw))
                .toList();
    }

    @Transactional
    public AdminJobResponse moderateJob(Long adminId, Long jobId, ModerateJobRequest request, String clientIp) {
        Job job = jobRepository.findByIdAndDeletedAtIsNull(jobId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy tin tuyển dụng."));

        String action = request.action().trim().toUpperCase(Locale.ROOT);
        String reason = StringUtils.hasText(request.reason()) ? request.reason().trim() : null;

        String auditAction;
        String notifTitle;
        String notifContent;

        switch (action) {
            case "APPROVE" -> {
                job.setStatus(JobStatus.APPROVED);
                job.setModerationReason(null);
                auditAction = "ADMIN_JOB_APPROVE";
                notifTitle = "Tin tuyển dụng đã được duyệt";
                notifContent = String.format("Tin tuyển dụng \"%s\" đã được phê duyệt và hiển thị công khai.", job.getTitle());
            }
            case "REJECT" -> {
                if (!StringUtils.hasText(reason)) {
                    throw AppException.badRequest(
                            "Vui lòng nhập lý do khi từ chối tin tuyển dụng.",
                            Map.of("reason", "Bắt buộc nhập lý do khi từ chối tin.")
                    );
                }
                job.setStatus(JobStatus.REJECTED);
                job.setModerationReason(reason);
                auditAction = "ADMIN_JOB_REJECT";
                notifTitle = "Tin tuyển dụng bị từ chối";
                notifContent = String.format("Tin tuyển dụng \"%s\" bị từ chối. Lý do: %s", job.getTitle(), reason);
            }
            case "HIDE" -> {
                if (!StringUtils.hasText(reason)) {
                    throw AppException.badRequest(
                            "Vui lòng nhập lý do khi ẩn tin tuyển dụng.",
                            Map.of("reason", "Bắt buộc nhập lý do khi ẩn tin.")
                    );
                }
                job.setStatus(JobStatus.HIDDEN);
                job.setModerationReason(reason);
                auditAction = "ADMIN_JOB_HIDE";
                notifTitle = "Tin tuyển dụng đã bị ẩn";
                notifContent = String.format("Tin tuyển dụng \"%s\" đã bị Quản trị viên ẩn khỏi cổng tìm kiếm. Lý do: %s", job.getTitle(), reason);
            }
            case "UNHIDE", "SHOW" -> {
                job.setStatus(JobStatus.APPROVED);
                job.setModerationReason(null);
                auditAction = "ADMIN_JOB_UNHIDE";
                notifTitle = "Tin tuyển dụng đã được hiển thị lại";
                notifContent = String.format("Tin tuyển dụng \"%s\" đã được Quản trị viên mở hiển thị trở lại.", job.getTitle());
            }
            default -> throw AppException.badRequest(
                    "Hành động kiểm duyệt không hợp lệ.",
                    Map.of("action", "Chỉ chấp nhận APPROVE, REJECT, HIDE hoặc UNHIDE.")
            );
        }

        Job saved = jobRepository.save(job);

        Notification notification = new Notification();
        notification.setUserId(saved.getEmployerId());
        notification.setType("JOB_MODERATED_" + saved.getStatus().name());
        notification.setTitle(notifTitle);
        notification.setContent(notifContent);
        notification.setReferenceUrl("/employer/jobs");
        notificationRepository.save(notification);

        auditLogService.record(
                adminId,
                auditAction,
                "JOB",
                saved.getId(),
                reason != null ? reason : notifTitle,
                clientIp
        );

        EmployerProfile ep = employerProfileRepository.findById(saved.getEmployerId()).orElse(null);
        User empUser = userRepository.findById(saved.getEmployerId()).orElse(null);
        Category industry = saved.getIndustryId() != null ? categoryRepository.findById(saved.getIndustryId()).orElse(null) : null;
        long appCount = applicationRepository.countByJobId(saved.getId());

        return toResponse(saved, ep, empUser, industry, appCount);
    }

    @Transactional
    public void deleteJob(Long adminId, Long jobId, String rawReason, String clientIp) {
        Job job = jobRepository.findByIdAndDeletedAtIsNull(jobId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy tin tuyển dụng."));

        String reason = StringUtils.hasText(rawReason)
                ? rawReason.trim()
                : "Quản trị viên xóa tin tuyển dụng.";

        job.setDeletedAt(LocalDateTime.now());
        job.setModerationReason(reason);
        Job saved = jobRepository.save(job);

        Notification notification = new Notification();
        notification.setUserId(saved.getEmployerId());
        notification.setType("JOB_DELETED_BY_ADMIN");
        notification.setTitle("Tin tuyển dụng đã bị xóa");
        notification.setContent(String.format(
                "Tin tuyển dụng \"%s\" đã bị Quản trị viên chuyển vào Thùng rác. Lý do: %s",
                saved.getTitle(),
                reason
        ));
        notification.setReferenceUrl("/employer/jobs");
        notificationRepository.save(notification);

        auditLogService.record(
                adminId,
                "ADMIN_DELETE_JOB",
                "JOB",
                saved.getId(),
                reason,
                clientIp
        );
    }

    private JobStatus parseOptionalJobStatus(String raw) {
        if (!StringUtils.hasText(raw)) {
            return null;
        }
        try {
            return JobStatus.valueOf(raw.trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException ex) {
            throw AppException.badRequest("Trạng thái lọc tin không hợp lệ.", Map.of("status", "Trạng thái không hợp lệ."));
        }
    }

    private AdminJobResponse toResponse(Job job, EmployerProfile ep, User empUser, Category industry, long appCount) {
        return new AdminJobResponse(
                job.getId(),
                job.getEmployerId(),
                ep != null ? ep.getCompanyName() : "Doanh nghiệp",
                ep != null ? ep.getVerificationStatus().name() : null,
                empUser != null ? empUser.getStatus().name() : null,
                job.getIndustryId(),
                industry != null ? industry.getName() : null,
                job.getTitle(),
                job.getLocation(),
                job.getWorkType(),
                job.getLevel(),
                job.getExperienceReq(),
                job.getQuantity(),
                job.getHiredCount(),
                job.getRemainingQuantity(),
                job.isFilled(),
                job.getSalaryMin(),
                job.getSalaryMax(),
                job.getDescription(),
                job.getRequirements(),
                job.getBenefits(),
                job.getDeadline(),
                job.getStatus().name(),
                job.getModerationReason(),
                job.getViewCount(),
                appCount,
                job.getCreatedAt(),
                job.getUpdatedAt()
        );
    }

    private boolean matchesKeyword(AdminJobResponse dto, String kw) {
        return contains(dto.title(), kw)
                || contains(dto.companyName(), kw)
                || contains(dto.location(), kw)
                || contains(dto.industryName(), kw);
    }

    private boolean contains(String value, String kw) {
        return value != null && value.toLowerCase(Locale.ROOT).contains(kw);
    }
}
