package com.jobweb.modules.job.service;

import com.jobweb.common.AppException;
import com.jobweb.modules.application.entity.ApplicationStatus;
import com.jobweb.modules.application.repository.ApplicationRepository;
import com.jobweb.modules.job.dto.CategoryOptionsResponse;
import com.jobweb.modules.job.dto.CategoryOptionsResponse.CategoryOption;
import com.jobweb.modules.job.dto.CategoryOptionsResponse.SalaryRangeOption;
import com.jobweb.modules.job.dto.CompanyPublicResponse;
import com.jobweb.modules.job.dto.JobCardResponse;
import com.jobweb.modules.job.dto.JobDetailResponse;
import com.jobweb.modules.job.dto.JobSearchRequest;
import com.jobweb.modules.job.dto.PortalStatsResponse;
import com.jobweb.modules.job.entity.Job;
import com.jobweb.modules.job.entity.JobStatus;
import com.jobweb.modules.job.repository.JobRepository;
import com.jobweb.modules.job.repository.JobSearchCriteria;
import com.jobweb.modules.job.repository.JobSearchCriteria.JobSort;
import com.jobweb.modules.job.repository.JobSearchRepository;
import com.jobweb.modules.job.repository.SavedJobRepository;
import com.jobweb.modules.user.entity.Category;
import com.jobweb.modules.user.entity.EmployerProfile;
import com.jobweb.modules.user.entity.Role;
import com.jobweb.modules.user.entity.User;
import com.jobweb.modules.user.entity.UserStatus;
import com.jobweb.modules.user.entity.VerificationStatus;
import com.jobweb.modules.user.repository.CategoryRepository;
import com.jobweb.modules.user.repository.EmployerProfileRepository;
import com.jobweb.modules.user.repository.UserRepository;
import com.jobweb.security.UserPrincipal;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Arrays;
import java.util.Collection;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.function.Function;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
public class PublicJobService {

    private static final ZoneId ZONE = ZoneId.of("Asia/Ho_Chi_Minh");
    private static final int DEFAULT_PAGE_SIZE = 12;
    private static final BigDecimal MILLION = BigDecimal.valueOf(1_000_000L);
    private static final BigDecimal MAX_MILLION = BigDecimal.valueOf(10_000L);
    private static final Pattern SALARY_RANGE_PATTERN = Pattern.compile("^(\\d+(?:[.,]\\d+)?)\\s*[-–~]\\s*(\\d+(?:[.,]\\d+)?).*");
    private static final Pattern SALARY_UNDER_PATTERN = Pattern.compile("^(?:dưới|duoi|under|<)\\s*(\\d+(?:[.,]\\d+)?).*");
    private static final Pattern SALARY_OVER_PATTERN = Pattern.compile("^(?:trên|tren|over|>)\\s*(\\d+(?:[.,]\\d+)?).*");
    private static final Pattern SALARY_UPTO_PATTERN = Pattern.compile("^(?:đến|den|up to|<=)\\s*(\\d+(?:[.,]\\d+)?).*");
    private static final Pattern SALARY_FROM_PATTERN = Pattern.compile("^(?:từ|tu|from|>=)\\s*(\\d+(?:[.,]\\d+)?).*");
    private static final Pattern SALARY_SINGLE_PATTERN = Pattern.compile("^(\\d+(?:[.,]\\d+)?)(?:\\s*(?:triệu|trieu|tr|m|m vnd))?$");

    /**
     * Các khoảng lương (đơn vị: triệu VNĐ/tháng) cho bộ lọc salaryRange.
     */
    public enum SalaryRange {
        UNDER_10("under-10", "Dưới 10 triệu", null, 10),
        FROM_10_TO_20("10-20", "10 - 20 triệu", 10, 20),
        FROM_20_TO_30("20-30", "20 - 30 triệu", 20, 30),
        FROM_30_TO_50("30-50", "30 - 50 triệu", 30, 50),
        OVER_50("over-50", "Trên 50 triệu", 50, null);

        private final String code;
        private final String label;
        private final Integer fromMillion;
        private final Integer toMillion;

        SalaryRange(String code, String label, Integer fromMillion, Integer toMillion) {
            this.code = code;
            this.label = label;
            this.fromMillion = fromMillion;
            this.toMillion = toMillion;
        }

        static SalaryRange fromCode(String code) {
            if (!StringUtils.hasText(code)) {
                return null;
            }
            return Arrays.stream(values())
                    .filter(r -> r.code.equals(code.trim()))
                    .findFirst()
                    .orElseThrow(() -> AppException.badRequest("Khoảng lương không hợp lệ."));
        }

        BigDecimal from() {
            return fromMillion == null ? null : MILLION.multiply(BigDecimal.valueOf(fromMillion));
        }

        BigDecimal to() {
            return toMillion == null ? null : MILLION.multiply(BigDecimal.valueOf(toMillion));
        }
    }

    private final JobRepository jobRepository;
    private final JobSearchRepository jobSearchRepository;
    private final SavedJobRepository savedJobRepository;
    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final EmployerProfileRepository employerProfileRepository;
    private final CategoryRepository categoryRepository;

    public PublicJobService(
            JobRepository jobRepository,
            JobSearchRepository jobSearchRepository,
            SavedJobRepository savedJobRepository,
            ApplicationRepository applicationRepository,
            UserRepository userRepository,
            EmployerProfileRepository employerProfileRepository,
            CategoryRepository categoryRepository
    ) {
        this.jobRepository = jobRepository;
        this.jobSearchRepository = jobSearchRepository;
        this.savedJobRepository = savedJobRepository;
        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
        this.employerProfileRepository = employerProfileRepository;
        this.categoryRepository = categoryRepository;
    }

    private static LocalDate today() {
        return LocalDate.now(ZONE);
    }

    // ==================== SEARCH ====================

    @Transactional(readOnly = true)
    public Page<JobCardResponse> searchJobs(JobSearchRequest request) {
        JobSort sort = JobSort.fromCode(request.sort());
        if (sort == null) {
            throw AppException.badRequest("Tiêu chí sắp xếp không hợp lệ.");
        }
        SalaryRange salaryRange = SalaryRange.fromCode(request.salaryRange());
        BigDecimal salaryFrom = salaryRange == null ? null : salaryRange.from();
        BigDecimal salaryTo = salaryRange == null ? null : salaryRange.to();
        if (salaryRange == null && StringUtils.hasText(request.salaryText())) {
            SalaryBounds parsed = parseFlexibleSalaryText(request.salaryText());
            salaryFrom = parsed.from();
            salaryTo = parsed.to();
        }

        JobSearchCriteria criteria = new JobSearchCriteria(
                trimToNull(request.keyword()),
                trimToNull(request.location()),
                request.industryId(),
                trimToNull(request.industry()),
                trimToNull(request.workType()),
                trimToNull(request.experienceReq()),
                trimToNull(request.level()),
                salaryFrom,
                salaryTo,
                sort,
                request.page() == null ? 0 : request.page(),
                request.size() == null ? DEFAULT_PAGE_SIZE : request.size(),
                today()
        );

        Page<Job> page = jobSearchRepository.search(criteria);
        List<Job> jobs = page.getContent();
        Map<Long, EmployerProfile> profiles = loadProfiles(jobs.stream().map(Job::getEmployerId).collect(Collectors.toSet()));
        Map<Long, Category> categories = loadCategories(jobs.stream().map(Job::getIndustryId).collect(Collectors.toSet()));
        LocalDate today = criteria.today();
        return page.map(job -> toCard(job, profiles.get(job.getEmployerId()), categories, today));
    }

    // ==================== DETAIL ====================

    @Transactional
    public JobDetailResponse getJobDetail(Long jobId, UserPrincipal viewer) {
        Job job = jobRepository.findByIdAndDeletedAtIsNull(jobId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy tin tuyển dụng."));

        boolean isOwner = viewer != null
                && viewer.getRole() == Role.EMPLOYER
                && Objects.equals(job.getEmployerId(), viewer.getId());
        boolean isAdmin = viewer != null && viewer.getRole() == Role.ADMIN;

        User employer = userRepository.findByIdAndDeletedAtIsNull(job.getEmployerId()).orElse(null);
        boolean employerActive = employer != null && employer.getStatus() == UserStatus.ACTIVE;
        boolean publiclyVisible = job.getStatus() == JobStatus.APPROVED && employerActive;

        if (!publiclyVisible && !isOwner && !isAdmin) {
            throw AppException.notFound("Không tìm thấy tin tuyển dụng hoặc tin đã ngừng hiển thị.");
        }

        EmployerProfile profile = employerProfileRepository.findById(job.getEmployerId()).orElse(null);
        Set<Long> categoryIds = new HashSet<>();
        categoryIds.add(job.getIndustryId());
        if (profile != null) {
            categoryIds.add(profile.getIndustryId());
        }
        Map<Long, Category> categories = loadCategories(categoryIds);

        long viewCount = job.getViewCount();
        if (!isOwner && !isAdmin) {
            jobRepository.incrementViewCount(job.getId());
            viewCount += 1;
        }

        LocalDate today = today();
        JobDetailResponse.CompanySummary company = profile == null ? null : new JobDetailResponse.CompanySummary(
                profile.getUserId(),
                profile.getCompanyName(),
                profile.getLogoUrl(),
                categoryName(categories, profile.getIndustryId()),
                profile.getCompanySize(),
                profile.getAddress(),
                profile.getWebsite(),
                profile.getVerificationStatus() == VerificationStatus.VERIFIED
        );

        boolean saved = false;
        boolean alreadyApplied = false;
        if (viewer != null && viewer.getRole() == Role.SEEKER) {
            saved = savedJobRepository.existsByIdSeekerIdAndIdJobId(viewer.getId(), job.getId());
            alreadyApplied = applicationRepository.existsBySeekerIdAndJobIdAndStatusNot(
                    viewer.getId(), job.getId(), ApplicationStatus.WITHDRAWN
            );
        }

        return new JobDetailResponse(
                job.getId(),
                job.getTitle(),
                job.getStatus().name(),
                job.getIndustryId(),
                categoryName(categories, job.getIndustryId()),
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
                viewCount,
                job.getCreatedAt(),
                isOwner,
                saved,
                alreadyApplied,
                company
        );
    }

    // ==================== COMPANY ====================

    @Transactional(readOnly = true)
    public CompanyPublicResponse getCompanyProfile(Long companyId) {
        User employer = userRepository.findByIdAndDeletedAtIsNull(companyId)
                .filter(u -> u.getRole() == Role.EMPLOYER && u.getStatus() == UserStatus.ACTIVE)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy hồ sơ doanh nghiệp."));
        EmployerProfile profile = employerProfileRepository.findById(employer.getId())
                .orElseThrow(() -> AppException.notFound("Không tìm thấy hồ sơ doanh nghiệp."));

        LocalDate today = today();
        List<Job> openJobs = jobRepository.findPublicOpenByEmployer(employer.getId(), today);

        Set<Long> categoryIds = openJobs.stream()
                .map(Job::getIndustryId)
                .filter(Objects::nonNull)
                .collect(Collectors.toCollection(HashSet::new));
        if (profile.getIndustryId() != null) {
            categoryIds.add(profile.getIndustryId());
        }
        Map<Long, Category> categories = loadCategories(categoryIds);

        List<JobCardResponse> cards = openJobs.stream()
                .map(job -> toCard(job, profile, categories, today))
                .toList();

        return new CompanyPublicResponse(
                profile.getUserId(),
                profile.getCompanyName(),
                profile.getLogoUrl(),
                profile.getIndustryId(),
                categoryName(categories, profile.getIndustryId()),
                profile.getCompanySize(),
                profile.getAddress(),
                profile.getWebsite(),
                profile.getContactEmail(),
                profile.getContactPhone(),
                profile.getDescription(),
                profile.getVerificationStatus() == VerificationStatus.VERIFIED,
                cards.size(),
                cards
        );
    }

    // ==================== CATEGORIES & STATS ====================

    @Transactional(readOnly = true)
    public CategoryOptionsResponse getFilterCategories() {
        return new CategoryOptionsResponse(
                toOptions(categoryRepository.findByTypeAndActiveTrueOrderByNameAsc("INDUSTRY")),
                toOptions(categoryRepository.findByTypeAndActiveTrueOrderByNameAsc("LOCATION")),
                toOptions(categoryRepository.findByTypeAndActiveTrueOrderByNameAsc("WORK_TYPE")),
                toOptions(categoryRepository.findByTypeAndActiveTrueOrderByNameAsc("LEVEL")),
                jobRepository.findPublicExperienceOptions(today()),
                Arrays.stream(SalaryRange.values())
                        .map(r -> new SalaryRangeOption(r.code, r.label))
                        .toList()
        );
    }

    @Transactional(readOnly = true)
    public PortalStatsResponse getPortalStats() {
        LocalDate today = today();
        return new PortalStatsResponse(
                jobRepository.countPublicOpen(today),
                jobRepository.countHiringCompanies(today),
                jobRepository.countPublicOpenCreatedSince(today, LocalDateTime.now(ZONE).minusDays(7)),
                categoryRepository.countByTypeAndActiveTrue("INDUSTRY")
        );
    }

    // ==================== HELPERS ====================

    private JobCardResponse toCard(Job job, EmployerProfile profile, Map<Long, Category> categories, LocalDate today) {
        return new JobCardResponse(
                job.getId(),
                job.getTitle(),
                job.getEmployerId(),
                profile == null ? null : profile.getCompanyName(),
                profile == null ? null : profile.getLogoUrl(),
                profile != null && profile.getVerificationStatus() == VerificationStatus.VERIFIED,
                job.getIndustryId(),
                categoryName(categories, job.getIndustryId()),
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
                job.getDeadline(),
                job.getDeadline() != null && job.getDeadline().isBefore(today),
                job.getViewCount(),
                job.getCreatedAt()
        );
    }

    private Map<Long, EmployerProfile> loadProfiles(Collection<Long> employerIds) {
        if (employerIds.isEmpty()) {
            return Map.of();
        }
        return employerProfileRepository.findAllById(employerIds).stream()
                .collect(Collectors.toMap(EmployerProfile::getUserId, Function.identity()));
    }

    private Map<Long, Category> loadCategories(Collection<Long> ids) {
        List<Long> nonNull = ids.stream().filter(Objects::nonNull).toList();
        if (nonNull.isEmpty()) {
            return Map.of();
        }
        return categoryRepository.findAllById(nonNull).stream()
                .collect(Collectors.toMap(Category::getId, Function.identity()));
    }

    private static String categoryName(Map<Long, Category> categories, Long id) {
        if (id == null) {
            return null;
        }
        Category c = categories.get(id);
        return c == null ? null : c.getName();
    }

    private static List<CategoryOption> toOptions(List<Category> categories) {
        return categories.stream()
                .map(c -> new CategoryOption(c.getId(), c.getName(), c.getSlug()))
                .toList();
    }

    private static String trimToNull(String value) {
        return StringUtils.hasText(value) ? value.trim() : null;
    }

    static SalaryBounds parseFlexibleSalaryText(String raw) {
        String s = raw.trim().toLowerCase(Locale.ROOT);
        Matcher m;
        if ((m = SALARY_RANGE_PATTERN.matcher(s)).matches()) {
            BigDecimal a = parseMillion(m.group(1));
            BigDecimal b = parseMillion(m.group(2));
            return a.compareTo(b) <= 0 ? new SalaryBounds(a, b) : new SalaryBounds(b, a);
        }
        if ((m = SALARY_UNDER_PATTERN.matcher(s)).matches() || (m = SALARY_UPTO_PATTERN.matcher(s)).matches()) {
            return new SalaryBounds(null, parseMillion(m.group(1)));
        }
        if ((m = SALARY_OVER_PATTERN.matcher(s)).matches() || (m = SALARY_FROM_PATTERN.matcher(s)).matches()) {
            return new SalaryBounds(parseMillion(m.group(1)), null);
        }
        if ((m = SALARY_SINGLE_PATTERN.matcher(s)).matches()) {
            BigDecimal val = parseMillion(m.group(1));
            return new SalaryBounds(val, val);
        }
        return new SalaryBounds(MILLION.multiply(MAX_MILLION), null);
    }

    private static BigDecimal parseMillion(String numStr) {
        BigDecimal val = new BigDecimal(numStr.replace(',', '.'));
        if (val.compareTo(MAX_MILLION) > 0) {
            val = MAX_MILLION;
        }
        return MILLION.multiply(val);
    }

    record SalaryBounds(BigDecimal from, BigDecimal to) {
    }
}
