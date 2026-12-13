package com.jobweb.modules.job.service;

import com.jobweb.common.AppException;
import com.jobweb.modules.application.entity.ApplicationStatus;
import com.jobweb.modules.application.repository.ApplicationRepository;
import com.jobweb.modules.job.dto.SavedJobResponse;
import com.jobweb.modules.job.entity.Job;
import com.jobweb.modules.job.entity.JobStatus;
import com.jobweb.modules.job.entity.SavedJob;
import com.jobweb.modules.job.entity.SavedJobId;
import com.jobweb.modules.job.repository.JobRepository;
import com.jobweb.modules.job.repository.SavedJobRepository;
import com.jobweb.modules.user.entity.Category;
import com.jobweb.modules.user.entity.EmployerProfile;
import com.jobweb.modules.user.entity.User;
import com.jobweb.modules.user.entity.UserStatus;
import com.jobweb.modules.user.entity.VerificationStatus;
import com.jobweb.modules.user.repository.CategoryRepository;
import com.jobweb.modules.user.repository.EmployerProfileRepository;
import com.jobweb.modules.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Collection;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class SavedJobService {

    private static final ZoneId ZONE = ZoneId.of("Asia/Ho_Chi_Minh");

    private final SavedJobRepository savedJobRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final EmployerProfileRepository employerProfileRepository;
    private final CategoryRepository categoryRepository;
    private final ApplicationRepository applicationRepository;

    public SavedJobService(
            SavedJobRepository savedJobRepository,
            JobRepository jobRepository,
            UserRepository userRepository,
            EmployerProfileRepository employerProfileRepository,
            CategoryRepository categoryRepository,
            ApplicationRepository applicationRepository
    ) {
        this.savedJobRepository = savedJobRepository;
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
        this.employerProfileRepository = employerProfileRepository;
        this.categoryRepository = categoryRepository;
        this.applicationRepository = applicationRepository;
    }

    @Transactional(readOnly = true)
    public List<SavedJobResponse> listSavedJobs(Long seekerId) {
        List<SavedJob> savedRows = savedJobRepository.findByIdSeekerIdOrderBySavedAtDesc(seekerId);
        if (savedRows.isEmpty()) {
            return List.of();
        }

        List<Long> jobIds = savedRows.stream()
                .map(s -> s.getId().getJobId())
                .toList();

        Map<Long, Job> jobsById = jobRepository.findAllById(jobIds).stream()
                .collect(Collectors.toMap(Job::getId, Function.identity()));

        Set<Long> employerIds = jobsById.values().stream()
                .map(Job::getEmployerId)
                .filter(Objects::nonNull)
                .collect(Collectors.toSet());

        Map<Long, User> employersById = employerIds.isEmpty()
                ? Map.of()
                : userRepository.findAllById(employerIds).stream()
                .collect(Collectors.toMap(User::getId, Function.identity()));

        Map<Long, EmployerProfile> profilesById = employerIds.isEmpty()
                ? Map.of()
                : employerProfileRepository.findAllById(employerIds).stream()
                .collect(Collectors.toMap(EmployerProfile::getUserId, Function.identity()));

        Set<Long> categoryIds = jobsById.values().stream()
                .map(Job::getIndustryId)
                .filter(Objects::nonNull)
                .collect(Collectors.toSet());
        Map<Long, Category> categoriesById = loadCategories(categoryIds);

        Set<Long> appliedJobIds = new HashSet<>(
                applicationRepository.findJobIdsBySeekerIdAndStatusNot(seekerId, ApplicationStatus.WITHDRAWN)
        );

        LocalDate today = LocalDate.now(ZONE);
        List<SavedJobResponse> results = new ArrayList<>(savedRows.size());
        for (SavedJob row : savedRows) {
            Job job = jobsById.get(row.getId().getJobId());
            if (job == null) {
                continue;
            }
            User employer = employersById.get(job.getEmployerId());
            EmployerProfile profile = profilesById.get(job.getEmployerId());
            results.add(toResponse(row, job, employer, profile, categoriesById, appliedJobIds.contains(job.getId()), today));
        }
        return results;
    }

    @Transactional
    public SavedJobResponse saveJob(Long seekerId, Long jobId) {
        Job job = jobRepository.findByIdAndDeletedAtIsNull(jobId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy tin tuyển dụng."));

        User employer = userRepository.findByIdAndDeletedAtIsNull(job.getEmployerId()).orElse(null);
        boolean employerActive = employer != null && employer.getStatus() == UserStatus.ACTIVE;
        if (job.getStatus() != JobStatus.APPROVED || !employerActive) {
            throw AppException.notFound("Tin tuyển dụng không tồn tại hoặc đã ngừng hiển thị.");
        }

        SavedJobId id = new SavedJobId(seekerId, jobId);
        SavedJob savedJob = savedJobRepository.findById(id)
                .orElseGet(() -> savedJobRepository.save(new SavedJob(seekerId, jobId)));

        EmployerProfile profile = employerProfileRepository.findById(job.getEmployerId()).orElse(null);
        Map<Long, Category> categories = job.getIndustryId() == null
                ? Map.of()
                : loadCategories(List.of(job.getIndustryId()));
        boolean alreadyApplied = applicationRepository.existsBySeekerIdAndJobIdAndStatusNot(
                seekerId, jobId, ApplicationStatus.WITHDRAWN
        );

        return toResponse(savedJob, job, employer, profile, categories, alreadyApplied, LocalDate.now(ZONE));
    }

    @Transactional
    public void unsaveJob(Long seekerId, Long jobId) {
        savedJobRepository.deleteByIdSeekerIdAndIdJobId(seekerId, jobId);
    }

    private SavedJobResponse toResponse(
            SavedJob row,
            Job job,
            User employer,
            EmployerProfile profile,
            Map<Long, Category> categories,
            boolean alreadyApplied,
            LocalDate today
    ) {
        boolean expired = job.getDeadline() != null && job.getDeadline().isBefore(today);
        boolean filled = job.isFilled();
        boolean employerActive = employer != null
                && employer.getDeletedAt() == null
                && employer.getStatus() == UserStatus.ACTIVE;
        boolean canApply = !expired
                && !filled
                && job.getDeletedAt() == null
                && job.getStatus() == JobStatus.APPROVED
                && employerActive
                && !alreadyApplied;

        Category industry = job.getIndustryId() == null ? null : categories.get(job.getIndustryId());

        return new SavedJobResponse(
                job.getId(),
                job.getTitle(),
                job.getStatus().name(),
                job.getEmployerId(),
                profile == null ? null : profile.getCompanyName(),
                profile == null ? null : profile.getLogoUrl(),
                profile != null && profile.getVerificationStatus() == VerificationStatus.VERIFIED,
                job.getIndustryId(),
                industry == null ? null : industry.getName(),
                job.getLocation(),
                job.getWorkType(),
                job.getLevel(),
                job.getExperienceReq(),
                job.getSalaryMin(),
                job.getSalaryMax(),
                job.getDeadline(),
                expired,
                filled,
                job.getRemainingQuantity(),
                alreadyApplied,
                canApply,
                row.getSavedAt()
        );
    }

    private Map<Long, Category> loadCategories(Collection<Long> ids) {
        List<Long> nonNull = ids.stream().filter(Objects::nonNull).toList();
        if (nonNull.isEmpty()) {
            return Map.of();
        }
        return categoryRepository.findAllById(nonNull).stream()
                .collect(Collectors.toMap(Category::getId, Function.identity()));
    }
}
