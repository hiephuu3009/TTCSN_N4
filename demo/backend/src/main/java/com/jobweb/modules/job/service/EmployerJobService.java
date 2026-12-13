package com.jobweb.modules.job.service;

import com.jobweb.common.AppException;
import com.jobweb.modules.application.repository.ApplicationRepository;
import com.jobweb.modules.job.dto.DeleteJobResultResponse;
import com.jobweb.modules.job.dto.EmployerJobResponse;
import com.jobweb.modules.job.dto.SaveEmployerJobRequest;
import com.jobweb.modules.job.entity.Job;
import com.jobweb.modules.job.entity.JobStatus;
import com.jobweb.modules.job.repository.JobRepository;
import com.jobweb.modules.notification.entity.Notification;
import com.jobweb.modules.notification.repository.NotificationRepository;
import com.jobweb.modules.user.entity.Category;
import com.jobweb.modules.user.entity.EmployerProfile;
import com.jobweb.modules.user.entity.Role;
import com.jobweb.modules.user.entity.User;
import com.jobweb.modules.user.entity.UserStatus;
import com.jobweb.modules.user.entity.VerificationStatus;
import com.jobweb.modules.user.repository.CategoryRepository;
import com.jobweb.modules.user.repository.EmployerProfileRepository;
import com.jobweb.modules.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Collection;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class EmployerJobService {

    private static final ZoneId ZONE = ZoneId.of("Asia/Ho_Chi_Minh");

    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final EmployerProfileRepository employerProfileRepository;
    private final CategoryRepository categoryRepository;
    private final NotificationRepository notificationRepository;

    public EmployerJobService(
            JobRepository jobRepository,
            ApplicationRepository applicationRepository,
            UserRepository userRepository,
            EmployerProfileRepository employerProfileRepository,
            CategoryRepository categoryRepository,
            NotificationRepository notificationRepository
    ) {
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
        this.employerProfileRepository = employerProfileRepository;
        this.categoryRepository = categoryRepository;
        this.notificationRepository = notificationRepository;
    }

    @Transactional(readOnly = true)
    public List<EmployerJobResponse> listMyJobs(Long employerId) {
        List<Job> jobs = jobRepository.findByEmployerIdAndDeletedAtIsNullOrderByUpdatedAtDescIdDesc(employerId);
        if (jobs.isEmpty()) {
            return List.of();
        }

        List<Long> jobIds = jobs.stream().map(Job::getId).toList();
        Map<Long, Long> appCounts = loadApplicationCounts(jobIds);

        Set<Long> categoryIds = jobs.stream()
                .map(Job::getIndustryId)
                .filter(Objects::nonNull)
                .collect(Collectors.toSet());
        Map<Long, Category> categories = loadCategories(categoryIds);

        LocalDate today = LocalDate.now(ZONE);
        return jobs.stream()
                .map(job -> toResponse(job, categories, appCounts.getOrDefault(job.getId(), 0L), today))
                .toList();
    }

    @Transactional
    public EmployerJobResponse createJob(Long employerId, SaveEmployerJobRequest request) {
        EmployerProfile profile = requireVerifiedActiveEmployer(employerId);
        validateBusinessFields(request);

        JobStatus targetStatus = Boolean.TRUE.equals(request.submitForReview())
                ? JobStatus.PENDING
                : JobStatus.DRAFT;

        Job job = new Job();
        job.setEmployerId(employerId);
        applyFields(job, request);
        job.setStatus(targetStatus);
        job.setModerationReason(null);

        Job saved = jobRepository.save(job);

        if (targetStatus == JobStatus.PENDING) {
            notifyAdminsForModeration(
                    saved,
                    profile.getCompanyName(),
                    "Tin tuyển dụng mới chờ kiểm duyệt",
                    String.format("Doanh nghiệp %s vừa gửi duyệt tin \"%s\".", profile.getCompanyName(), saved.getTitle())
            );
        }

        Map<Long, Category> categories = saved.getIndustryId() == null
                ? Map.of()
                : loadCategories(List.of(saved.getIndustryId()));
        return toResponse(saved, categories, 0L, LocalDate.now(ZONE));
    }

    @Transactional
    public EmployerJobResponse updateJob(Long employerId, Long jobId, SaveEmployerJobRequest request) {
        Job job = requireOwnedJob(employerId, jobId);
        User employer = requireActiveEmployerAccount(employerId);
        EmployerProfile profile = employerProfileRepository.findById(employer.getId()).orElse(null);

        validateBusinessFields(request);
        if (request.quantity() < job.getHiredCount()) {
            throw AppException.badRequest(
                    String.format("Số lượng tuyển không được nhỏ hơn số ứng viên đã tuyển (%d người).", job.getHiredCount()),
                    Map.of("quantity", "Số lượng tuyển phải lớn hơn hoặc bằng số người đã tuyển (" + job.getHiredCount() + ").")
            );
        }

        JobStatus previousStatus = job.getStatus();
        applyFields(job, request);

        boolean shouldNotifyAdmins = false;
        String notifTitle = null;
        String notifContent = null;
        String companyName = profile != null && StringUtils.hasText(profile.getCompanyName())
                ? profile.getCompanyName()
                : employer.getUsername();

        if (previousStatus == JobStatus.APPROVED) {
            // Sửa nội dung tin đang APPROVED -> tự động đưa về PENDING & thông báo Admin duyệt lại
            job.setStatus(JobStatus.PENDING);
            job.setModerationReason(null);
            shouldNotifyAdmins = true;
            notifTitle = "Tin tuyển dụng đã chỉnh sửa cần duyệt lại";
            notifContent = String.format(
                    "Doanh nghiệp %s vừa chỉnh sửa tin đã duyệt \"%s\". Tin đã được chuyển về trạng thái Chờ duyệt.",
                    companyName,
                    job.getTitle()
            );
        } else if (Boolean.TRUE.equals(request.submitForReview())) {
            if (profile == null || profile.getVerificationStatus() != VerificationStatus.VERIFIED) {
                throw AppException.forbidden(
                        "Hồ sơ doanh nghiệp chưa được xác minh. Vui lòng chờ Quản trị viên xác minh trước khi gửi duyệt tin."
                );
            }
            job.setStatus(JobStatus.PENDING);
            job.setModerationReason(null);
            shouldNotifyAdmins = true;
            notifTitle = "Tin tuyển dụng chờ kiểm duyệt";
            notifContent = String.format("Doanh nghiệp %s vừa gửi duyệt tin \"%s\".", companyName, job.getTitle());
        } else if (Boolean.FALSE.equals(request.submitForReview())
                && (previousStatus == JobStatus.REJECTED || previousStatus == JobStatus.CLOSED || previousStatus == JobStatus.DRAFT)) {
            job.setStatus(JobStatus.DRAFT);
        }

        Job saved = jobRepository.save(job);

        if (shouldNotifyAdmins) {
            notifyAdminsForModeration(saved, companyName, notifTitle, notifContent);
        }

        long appCount = applicationRepository.countByJobId(saved.getId());
        Map<Long, Category> categories = saved.getIndustryId() == null
                ? Map.of()
                : loadCategories(List.of(saved.getIndustryId()));
        return toResponse(saved, categories, appCount, LocalDate.now(ZONE));
    }

    @Transactional
    public EmployerJobResponse closeJob(Long employerId, Long jobId) {
        Job job = requireOwnedJob(employerId, jobId);
        requireActiveEmployerAccount(employerId);

        if (job.getStatus() != JobStatus.CLOSED) {
            job.setStatus(JobStatus.CLOSED);
            job = jobRepository.save(job);
        }

        long appCount = applicationRepository.countByJobId(job.getId());
        Map<Long, Category> categories = job.getIndustryId() == null
                ? Map.of()
                : loadCategories(List.of(job.getIndustryId()));
        return toResponse(job, categories, appCount, LocalDate.now(ZONE));
    }

    @Transactional
    public DeleteJobResultResponse deleteJob(Long employerId, Long jobId) {
        Job job = requireOwnedJob(employerId, jobId);
        requireActiveEmployerAccount(employerId);

        long appCount = applicationRepository.countByJobId(job.getId());
        if (appCount > 0) {
            job.setStatus(JobStatus.CLOSED);
            jobRepository.save(job);
            return new DeleteJobResultResponse(job.getId(), "CLOSED", JobStatus.CLOSED.name(), appCount);
        }

        job.setDeletedAt(LocalDateTime.now());
        jobRepository.save(job);
        return new DeleteJobResultResponse(job.getId(), "SOFT_DELETED", job.getStatus().name(), 0L);
    }

    // ==================== HELPERS ====================

    private User requireActiveEmployerAccount(Long employerId) {
        User employer = userRepository.findByIdAndDeletedAtIsNull(employerId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy tài khoản nhà tuyển dụng."));
        if (employer.getStatus() == UserStatus.LOCKED) {
            throw AppException.forbidden("Tài khoản nhà tuyển dụng đang bị khóa, không thể thao tác tin tuyển dụng.");
        }
        return employer;
    }

    private EmployerProfile requireVerifiedActiveEmployer(Long employerId) {
        User employer = requireActiveEmployerAccount(employerId);
        EmployerProfile profile = employerProfileRepository.findById(employer.getId())
                .orElseThrow(() -> AppException.forbidden("Vui lòng hoàn thiện hồ sơ doanh nghiệp trước khi đăng tin."));
        if (profile.getVerificationStatus() != VerificationStatus.VERIFIED) {
            throw AppException.forbidden(
                    "Hồ sơ doanh nghiệp chưa được xác minh. Vui lòng chờ Quản trị viên xác minh trước khi đăng tin tuyển dụng."
            );
        }
        return profile;
    }

    private Job requireOwnedJob(Long employerId, Long jobId) {
        Job job = jobRepository.findByIdAndDeletedAtIsNull(jobId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy tin tuyển dụng."));
        if (!Objects.equals(job.getEmployerId(), employerId)) {
            throw AppException.forbidden("Bạn không có quyền thao tác trên tin tuyển dụng của doanh nghiệp khác.");
        }
        return job;
    }

    private void validateBusinessFields(SaveEmployerJobRequest request) {
        Map<String, String> errors = new LinkedHashMap<>();

        if (request.salaryMin() == null || request.salaryMin().compareTo(BigDecimal.ZERO) <= 0) {
            errors.put("salaryMin", "Mức lương tối thiểu phải lớn hơn 0.");
        }
        if (request.salaryMax() == null || request.salaryMax().compareTo(BigDecimal.ZERO) <= 0) {
            errors.put("salaryMax", "Mức lương tối đa phải lớn hơn 0.");
        } else if (request.salaryMin() != null && request.salaryMax().compareTo(request.salaryMin()) < 0) {
            errors.put("salaryMax", "Mức lương tối đa phải lớn hơn hoặc bằng mức lương tối thiểu.");
        }

        if (request.quantity() == null || request.quantity() <= 0) {
            errors.put("quantity", "Số lượng tuyển phải lớn hơn 0.");
        }

        LocalDate today = LocalDate.now(ZONE);
        if (request.deadline() == null) {
            errors.put("deadline", "Vui lòng chọn hạn nộp hồ sơ.");
        } else if (request.deadline().isBefore(today)) {
            errors.put("deadline", "Hạn nộp hồ sơ phải từ ngày hôm nay trở đi.");
        }

        if (request.industryId() != null) {
            Category industry = categoryRepository.findById(request.industryId()).orElse(null);
            if (industry == null || !"INDUSTRY".equals(industry.getType())) {
                errors.put("industryId", "Ngành nghề không hợp lệ.");
            }
        }

        if (!errors.isEmpty()) {
            throw AppException.badRequest("Dữ liệu tin tuyển dụng không hợp lệ.", errors);
        }
    }

    private void applyFields(Job job, SaveEmployerJobRequest request) {
        job.setTitle(request.title().trim());
        job.setIndustryId(request.industryId());
        job.setLocation(request.location().trim());
        job.setWorkType(request.workType().trim());
        job.setLevel(request.level().trim());
        job.setExperienceReq(StringUtils.hasText(request.experienceReq()) ? request.experienceReq().trim() : null);
        job.setQuantity(request.quantity());
        job.setSalaryMin(request.salaryMin());
        job.setSalaryMax(request.salaryMax());
        job.setDescription(request.description().trim());
        job.setRequirements(request.requirements().trim());
        job.setBenefits(StringUtils.hasText(request.benefits()) ? request.benefits().trim() : null);
        job.setDeadline(request.deadline());
    }

    private void notifyAdminsForModeration(Job job, String companyName, String title, String content) {
        List<User> admins = userRepository.findByRoleAndDeletedAtIsNull(Role.ADMIN);
        for (User admin : admins) {
            if (admin.getStatus() != UserStatus.ACTIVE) {
                continue;
            }
            Notification n = new Notification();
            n.setUserId(admin.getId());
            n.setType("JOB_MODERATION_PENDING");
            n.setTitle(title);
            n.setContent(content);
            n.setReferenceUrl("/admin/moderation?jobId=" + job.getId());
            notificationRepository.save(n);
        }
    }

    private Map<Long, Long> loadApplicationCounts(Collection<Long> jobIds) {
        if (jobIds.isEmpty()) {
            return Map.of();
        }
        Map<Long, Long> result = new HashMap<>();
        for (Object[] row : applicationRepository.countGroupByJobIdIn(jobIds)) {
            Long id = ((Number) row[0]).longValue();
            Long count = ((Number) row[1]).longValue();
            result.put(id, count);
        }
        return result;
    }

    private Map<Long, Category> loadCategories(Collection<Long> ids) {
        List<Long> nonNull = ids.stream().filter(Objects::nonNull).toList();
        if (nonNull.isEmpty()) {
            return Map.of();
        }
        return categoryRepository.findAllById(nonNull).stream()
                .collect(Collectors.toMap(Category::getId, Function.identity()));
    }

    private EmployerJobResponse toResponse(
            Job job,
            Map<Long, Category> categories,
            long applicationCount,
            LocalDate today
    ) {
        Category industry = job.getIndustryId() == null ? null : categories.get(job.getIndustryId());
        return new EmployerJobResponse(
                job.getId(),
                job.getTitle(),
                job.getIndustryId(),
                industry == null ? null : industry.getName(),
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
                job.getDeadline() != null && job.getDeadline().isBefore(today),
                job.getStatus().name(),
                job.getModerationReason(),
                job.getViewCount(),
                applicationCount,
                job.getCreatedAt(),
                job.getUpdatedAt()
        );
    }
}
