package com.jobweb;

import com.jobweb.modules.job.entity.Job;
import com.jobweb.modules.job.entity.JobStatus;
import com.jobweb.modules.job.repository.JobRepository;
import com.jobweb.modules.notification.repository.NotificationRepository;
import com.jobweb.modules.user.entity.Category;
import com.jobweb.modules.user.entity.EmployerProfile;
import com.jobweb.modules.user.entity.Role;
import com.jobweb.modules.user.entity.SeekerProfile;
import com.jobweb.modules.user.entity.User;
import com.jobweb.modules.user.entity.UserStatus;
import com.jobweb.modules.user.entity.VerificationStatus;
import com.jobweb.modules.user.repository.CategoryRepository;
import com.jobweb.modules.user.repository.EmployerProfileRepository;
import com.jobweb.modules.user.repository.SeekerProfileRepository;
import com.jobweb.modules.user.repository.UserRepository;
import com.jobweb.security.JwtProvider;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.support.TransactionTemplate;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.containsInAnyOrder;
import static org.hamcrest.Matchers.hasItem;
import static org.hamcrest.Matchers.not;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class PublicJobSearchIntegrationTest {

    private static final LocalDate TODAY = LocalDate.now(ZoneId.of("Asia/Ho_Chi_Minh"));

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SeekerProfileRepository seekerProfileRepository;

    @Autowired
    private EmployerProfileRepository employerProfileRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private JwtProvider jwtProvider;

    @Autowired
    private TransactionTemplate transactionTemplate;

    private User adminUser;
    private User seekerUser;
    private User employerUser;
    private User lockedEmployerUser;
    private Category itIndustry;
    private Category financeIndustry;

    private Job seniorJava;
    private Job javaBackend;
    private Job accountant;
    private Job pendingJob;
    private Job hiddenJob;
    private Job draftJob;
    private Job expiredJob;
    private Job deletedJob;
    private Job lockedEmployerJob;

    @BeforeEach
    void setupData() {
        transactionTemplate.executeWithoutResult(status -> {
            jobRepository.deleteAllInBatch();
            notificationRepository.deleteAllInBatch();
            employerProfileRepository.deleteAllInBatch();
            seekerProfileRepository.deleteAllInBatch();
            userRepository.deleteAllInBatch();
            categoryRepository.deleteAllInBatch();

            itIndustry = createCategory("INDUSTRY", "Công nghệ thông tin", "cntt-p4");
            financeIndustry = createCategory("INDUSTRY", "Tài chính - Ngân hàng", "tai-chinh-p4");
            createCategory("LOCATION", "Hà Nội", "ha-noi-p4");
            createCategory("LOCATION", "TP. Hồ Chí Minh", "hcm-p4");
            createCategory("WORK_TYPE", "Toàn thời gian", "full-time-p4");
            createCategory("LEVEL", "Trưởng nhóm (Senior)", "senior-p4");
            Category inactive = createCategory("LOCATION", "Hải Phòng", "hai-phong-p4");
            inactive.setActive(false);
            categoryRepository.save(inactive);

            adminUser = createUser("admin_p4", "admin_p4@demo.vn", "0900000401", Role.ADMIN, UserStatus.ACTIVE);

            seekerUser = createUser("seeker_p4", "seeker_p4@demo.vn", "0900000402", Role.SEEKER, UserStatus.ACTIVE);
            SeekerProfile sp = new SeekerProfile();
            sp.setUser(seekerUser);
            sp.setFullName("Nguyễn Minh Anh");
            seekerProfileRepository.save(sp);

            employerUser = createUser("emp_p4", "emp_p4@demo.vn", "0900000403", Role.EMPLOYER, UserStatus.ACTIVE);
            createEmployerProfile(employerUser, "TechCorp Vietnam", "0104440001");

            lockedEmployerUser = createUser("emp_p4_locked", "emp_p4_locked@demo.vn", "0900000404", Role.EMPLOYER, UserStatus.LOCKED);
            createEmployerProfile(lockedEmployerUser, "LockedCorp JSC", "0104440002");

            seniorJava = createJob(employerUser, itIndustry, "Senior Java Spring Boot Engineer", "Hà Nội",
                    "Toàn thời gian", "Trưởng nhóm (Senior)", "3-5 năm", 30, 45, JobStatus.APPROVED, TODAY.plusDays(30),
                    LocalDateTime.now().minusDays(3));
            seniorJava.setViewCount(10);
            seniorJava = jobRepository.save(seniorJava);

            javaBackend = createJob(employerUser, itIndustry, "Java Backend Developer", "TP. Hồ Chí Minh",
                    "Hybrid", "Chuyên viên (Middle)", "2-3 năm", 20, 28, JobStatus.APPROVED, TODAY.plusDays(10),
                    LocalDateTime.now().minusDays(2));

            accountant = createJob(employerUser, financeIndustry, "Kế toán tổng hợp", "Hà Nội",
                    "Toàn thời gian", "Nhân viên (Junior)", "1-2 năm", 10, 15, JobStatus.APPROVED, TODAY.plusDays(20),
                    LocalDateTime.now().minusDays(1));

            pendingJob = createJob(employerUser, itIndustry, "Java Architect Pending", "Hà Nội",
                    "Toàn thời gian", "Trưởng nhóm (Senior)", "10 năm", 50, 80, JobStatus.PENDING, TODAY.plusDays(30));
            hiddenJob = createJob(employerUser, itIndustry, "Java Hidden Engineer", "Hà Nội",
                    "Toàn thời gian", "Trưởng nhóm (Senior)", "3-5 năm", 30, 45, JobStatus.HIDDEN, TODAY.plusDays(30));
            draftJob = createJob(employerUser, itIndustry, "Java Draft Engineer", "Hà Nội",
                    "Toàn thời gian", "Trưởng nhóm (Senior)", "3-5 năm", 30, 45, JobStatus.DRAFT, TODAY.plusDays(30));
            expiredJob = createJob(employerUser, itIndustry, "Java Expired Engineer", "Hà Nội",
                    "Toàn thời gian", "Trưởng nhóm (Senior)", "3-5 năm", 30, 45, JobStatus.APPROVED, TODAY.minusDays(1));

            deletedJob = createJob(employerUser, itIndustry, "Java Deleted Engineer", "Hà Nội",
                    "Toàn thời gian", "Trưởng nhóm (Senior)", "3-5 năm", 30, 45, JobStatus.APPROVED, TODAY.plusDays(30));
            deletedJob.setDeletedAt(LocalDateTime.now());
            deletedJob = jobRepository.save(deletedJob);

            lockedEmployerJob = createJob(lockedEmployerUser, itIndustry, "Java Locked Employer Engineer", "Hà Nội",
                    "Toàn thời gian", "Trưởng nhóm (Senior)", "3-5 năm", 30, 45, JobStatus.APPROVED, TODAY.plusDays(30));
        });
    }

    @AfterEach
    void cleanupJobs() {
        jobRepository.deleteAllInBatch();
    }

    private Category createCategory(String type, String name, String slug) {
        Category c = new Category();
        c.setType(type);
        c.setName(name);
        c.setSlug(slug);
        c.setActive(true);
        return categoryRepository.save(c);
    }

    private User createUser(String username, String email, String phone, Role role, UserStatus status) {
        User u = new User();
        u.setUsername(username);
        u.setEmail(email);
        u.setPhone(phone);
        u.setPasswordHash("$2a$12$RXHhqbJ0vHRNk3.8LUy3oe/SBvqZP4mZeutUQ2AbbUSuPDf8CnCSK");
        u.setRole(role);
        u.setStatus(status);
        return userRepository.save(u);
    }

    private void createEmployerProfile(User user, String companyName, String taxCode) {
        EmployerProfile ep = new EmployerProfile();
        ep.setUser(user);
        ep.setCompanyName(companyName);
        ep.setTaxCode(taxCode);
        ep.setIndustryId(itIndustry.getId());
        ep.setCompanySize("100-500 nhân sự");
        ep.setAddress("Nam Từ Liêm, Hà Nội");
        ep.setDescription("Doanh nghiệp công nghệ SaaS.");
        ep.setVerificationStatus(VerificationStatus.VERIFIED);
        employerProfileRepository.save(ep);
    }

    private Job createJob(User employer, Category industry, String title, String location, String workType,
                          String level, String experience, int salaryMinMillion, int salaryMaxMillion,
                          JobStatus status, LocalDate deadline) {
        return createJob(employer, industry, title, location, workType, level, experience,
                salaryMinMillion, salaryMaxMillion, status, deadline, null);
    }

    private Job createJob(User employer, Category industry, String title, String location, String workType,
                          String level, String experience, int salaryMinMillion, int salaryMaxMillion,
                          JobStatus status, LocalDate deadline, LocalDateTime createdAt) {
        Job j = new Job();
        j.setCreatedAt(createdAt);
        j.setEmployerId(employer.getId());
        j.setIndustryId(industry.getId());
        j.setTitle(title);
        j.setLocation(location);
        j.setWorkType(workType);
        j.setLevel(level);
        j.setExperienceReq(experience);
        j.setQuantity(2);
        j.setSalaryMin(BigDecimal.valueOf(salaryMinMillion * 1_000_000L));
        j.setSalaryMax(BigDecimal.valueOf(salaryMaxMillion * 1_000_000L));
        j.setDescription("Mô tả công việc " + title + " với hệ thống microservices.");
        j.setRequirements("Yêu cầu kỹ năng chuyên môn cho vị trí " + title + ".");
        j.setBenefits("Thưởng tháng 13, bảo hiểm sức khỏe.");
        j.setDeadline(deadline);
        j.setStatus(status);
        return jobRepository.save(j);
    }

    @Test
    void publicSearchShouldOnlyExposeApprovedOpenJobsOfActiveEmployers() throws Exception {
        // Không có token -> vẫn truy cập được API public, chỉ trả 3 tin APPROVED hợp lệ
        mockMvc.perform(get("/api/v1/jobs").param("size", "50"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.meta.totalElements").value(3))
                .andExpect(jsonPath("$.data[*].title", containsInAnyOrder(
                        "Senior Java Spring Boot Engineer", "Java Backend Developer", "Kế toán tổng hợp")))
                .andExpect(jsonPath("$.data[0].companyName").value("TechCorp Vietnam"))
                .andExpect(jsonPath("$.data[0].companyVerified").value(true));

        // Từ khóa "java" khớp cả các tin PENDING/HIDDEN/DRAFT/hết hạn/đã xóa/NTD bị khóa nhưng KHÔNG được lọt ra
        mockMvc.perform(get("/api/v1/jobs").param("keyword", "java").param("size", "50"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.meta.totalElements").value(2))
                .andExpect(jsonPath("$.data[*].id", containsInAnyOrder(
                        seniorJava.getId().intValue(), javaBackend.getId().intValue())))
                .andExpect(jsonPath("$.data[*].id", not(hasItem(pendingJob.getId().intValue()))))
                .andExpect(jsonPath("$.data[*].id", not(hasItem(hiddenJob.getId().intValue()))))
                .andExpect(jsonPath("$.data[*].id", not(hasItem(draftJob.getId().intValue()))))
                .andExpect(jsonPath("$.data[*].id", not(hasItem(expiredJob.getId().intValue()))))
                .andExpect(jsonPath("$.data[*].id", not(hasItem(deletedJob.getId().intValue()))))
                .andExpect(jsonPath("$.data[*].id", not(hasItem(lockedEmployerJob.getId().intValue()))));

        // Tìm theo tên công ty
        mockMvc.perform(get("/api/v1/jobs").param("keyword", "techcorp"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.meta.totalElements").value(3));
    }

    @Test
    void searchShouldCombineSixFiltersSortAndPaginate() throws Exception {
        // Kết hợp keyword + 6 tiêu chí lọc
        mockMvc.perform(get("/api/v1/jobs")
                        .param("keyword", "spring")
                        .param("location", "Hà Nội")
                        .param("industryId", String.valueOf(itIndustry.getId()))
                        .param("workType", "Toàn thời gian")
                        .param("experienceReq", "3-5 năm")
                        .param("salaryRange", "30-50")
                        .param("level", "Trưởng nhóm (Senior)"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.meta.totalElements").value(1))
                .andExpect(jsonPath("$.data[0].id").value(seniorJava.getId()))
                .andExpect(jsonPath("$.data[0].industryName").value("Công nghệ thông tin"));

        // Lọc địa điểm + ngành nghề
        mockMvc.perform(get("/api/v1/jobs")
                        .param("location", "Hà Nội")
                        .param("industryId", String.valueOf(financeIndustry.getId())))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.meta.totalElements").value(1))
                .andExpect(jsonPath("$.data[0].title").value("Kế toán tổng hợp"));

        // Khoảng lương không có tin nào phù hợp -> danh sách rỗng
        mockMvc.perform(get("/api/v1/jobs").param("salaryRange", "under-10"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.meta.totalElements").value(0))
                .andExpect(jsonPath("$.data").isEmpty());

        // Sắp xếp theo lương giảm dần / tăng dần / hạn nộp / mới nhất
        mockMvc.perform(get("/api/v1/jobs").param("sort", "salary_desc"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data[0].id").value(seniorJava.getId()))
                .andExpect(jsonPath("$.data[2].id").value(accountant.getId()));

        mockMvc.perform(get("/api/v1/jobs").param("sort", "salary_asc"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data[0].id").value(accountant.getId()));

        mockMvc.perform(get("/api/v1/jobs").param("sort", "deadline"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data[0].id").value(javaBackend.getId()));

        mockMvc.perform(get("/api/v1/jobs").param("sort", "newest"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data[0].id").value(accountant.getId()));

        // Phân trang
        mockMvc.perform(get("/api/v1/jobs").param("size", "2").param("page", "1").param("sort", "newest"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.meta.page").value(1))
                .andExpect(jsonPath("$.meta.totalPages").value(2))
                .andExpect(jsonPath("$.meta.hasPrevious").value(true))
                .andExpect(jsonPath("$.data.length()").value(1))
                .andExpect(jsonPath("$.data[0].id").value(seniorJava.getId()));
    }

    @Test
    void invalidSearchParamsShouldReturnBadRequest() throws Exception {
        mockMvc.perform(get("/api/v1/jobs").param("sort", "drop table"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.sort").isNotEmpty());

        mockMvc.perform(get("/api/v1/jobs").param("size", "500"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.size").isNotEmpty());

        mockMvc.perform(get("/api/v1/jobs").param("industryId", "abc"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.industryId").isNotEmpty());

        mockMvc.perform(get("/api/v1/jobs").param("salaryRange", "1-999"))
                .andExpect(status().isBadRequest());

        mockMvc.perform(get("/api/v1/jobs/not-a-number"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void jobDetailShouldIncreaseViewCountExceptOwnerOrAdminAndHideNonPublicJobs() throws Exception {
        // Khách vãng lai xem -> tăng view (10 -> 11)
        mockMvc.perform(get("/api/v1/jobs/{id}", seniorJava.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.title").value("Senior Java Spring Boot Engineer"))
                .andExpect(jsonPath("$.data.viewCount").value(11))
                .andExpect(jsonPath("$.data.expired").value(false))
                .andExpect(jsonPath("$.data.viewerIsOwner").value(false))
                .andExpect(jsonPath("$.data.company.id").value(employerUser.getId()))
                .andExpect(jsonPath("$.data.company.companyName").value("TechCorp Vietnam"))
                .andExpect(jsonPath("$.data.company.verified").value(true));

        // Ứng viên đăng nhập xem -> tăng view (11 -> 12)
        String seekerToken = jwtProvider.generateAccessToken(seekerUser);
        mockMvc.perform(get("/api/v1/jobs/{id}", seniorJava.getId())
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.viewCount").value(12));

        // Chủ tin xem -> KHÔNG tăng view
        String ownerToken = jwtProvider.generateAccessToken(employerUser);
        mockMvc.perform(get("/api/v1/jobs/{id}", seniorJava.getId())
                        .header("Authorization", "Bearer " + ownerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.viewCount").value(12))
                .andExpect(jsonPath("$.data.viewerIsOwner").value(true));

        // Admin xem -> KHÔNG tăng view
        String adminToken = jwtProvider.generateAccessToken(adminUser);
        mockMvc.perform(get("/api/v1/jobs/{id}", seniorJava.getId())
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.viewCount").value(12));

        assertThat(jobRepository.findById(seniorJava.getId()).orElseThrow().getViewCount()).isEqualTo(12);

        // Tin PENDING / HIDDEN / DRAFT: công chúng & ứng viên nhận 404, chủ tin vẫn xem trước được
        mockMvc.perform(get("/api/v1/jobs/{id}", pendingJob.getId()))
                .andExpect(status().isNotFound());
        mockMvc.perform(get("/api/v1/jobs/{id}", hiddenJob.getId())
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isNotFound());
        mockMvc.perform(get("/api/v1/jobs/{id}", draftJob.getId()))
                .andExpect(status().isNotFound());
        mockMvc.perform(get("/api/v1/jobs/{id}", draftJob.getId())
                        .header("Authorization", "Bearer " + ownerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.status").value("DRAFT"));

        // Tin của NTD bị khóa / tin đã xóa mềm -> 404
        mockMvc.perform(get("/api/v1/jobs/{id}", lockedEmployerJob.getId()))
                .andExpect(status().isNotFound());
        mockMvc.perform(get("/api/v1/jobs/{id}", deletedJob.getId()))
                .andExpect(status().isNotFound());

        // Tin APPROVED đã quá hạn: xem được chi tiết nhưng gắn cờ expired
        mockMvc.perform(get("/api/v1/jobs/{id}", expiredJob.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.expired").value(true));
    }

    @Test
    void companyProfileCategoriesAndStatsShouldReturnRealPublicData() throws Exception {
        mockMvc.perform(get("/api/v1/companies/{id}", employerUser.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.companyName").value("TechCorp Vietnam"))
                .andExpect(jsonPath("$.data.industryName").value("Công nghệ thông tin"))
                .andExpect(jsonPath("$.data.taxCode").doesNotExist())
                .andExpect(jsonPath("$.data.openJobCount").value(3))
                .andExpect(jsonPath("$.data.openJobs[*].id", not(hasItem(pendingJob.getId().intValue()))))
                .andExpect(jsonPath("$.data.openJobs[*].id", not(hasItem(expiredJob.getId().intValue()))));

        // NTD bị khóa / tài khoản không phải NTD -> 404
        mockMvc.perform(get("/api/v1/companies/{id}", lockedEmployerUser.getId()))
                .andExpect(status().isNotFound());
        mockMvc.perform(get("/api/v1/companies/{id}", seekerUser.getId()))
                .andExpect(status().isNotFound());

        // Danh mục active cho bộ lọc (không trả danh mục bị vô hiệu hóa)
        mockMvc.perform(get("/api/v1/categories"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.industries.length()").value(2))
                .andExpect(jsonPath("$.data.locations[*].name", containsInAnyOrder("Hà Nội", "TP. Hồ Chí Minh")))
                .andExpect(jsonPath("$.data.workTypes.length()").value(1))
                .andExpect(jsonPath("$.data.levels.length()").value(1))
                .andExpect(jsonPath("$.data.experiences", containsInAnyOrder("1-2 năm", "2-3 năm", "3-5 năm")))
                .andExpect(jsonPath("$.data.salaryRanges.length()").value(5));

        // Số liệu Hero banner
        mockMvc.perform(get("/api/v1/jobs/stats"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.openJobs").value(3))
                .andExpect(jsonPath("$.data.hiringCompanies").value(1))
                .andExpect(jsonPath("$.data.newJobsLast7Days").value(3))
                .andExpect(jsonPath("$.data.activeIndustries").value(2));
    }

    @Test
    void flexibleComboboxFiltersShouldMatchPartialLocationIndustryAndSalaryTextSafely() throws Exception {
        // Partial location LIKE matching ("Hồ Chí Minh" matches "TP. Hồ Chí Minh")
        mockMvc.perform(get("/api/v1/jobs").param("location", "Hồ Chí Minh"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.meta.totalElements").value(1))
                .andExpect(jsonPath("$.data[0].id").value(javaBackend.getId()));

        // Free-text industry filter ("Tài chính" matches "Tài chính - Ngân hàng")
        mockMvc.perform(get("/api/v1/jobs").param("industry", "Tài chính"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.meta.totalElements").value(1))
                .andExpect(jsonPath("$.data[0].id").value(accountant.getId()));

        // Flexible salaryText: "20 - 35" matches seniorJava (30-45) & javaBackend (20-28)
        mockMvc.perform(get("/api/v1/jobs").param("salaryText", "20 - 35"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.meta.totalElements").value(2))
                .andExpect(jsonPath("$.data[*].id", containsInAnyOrder(
                        seniorJava.getId().intValue(), javaBackend.getId().intValue())));

        // Flexible salaryText: "Trên 29" / "over 29" matches only seniorJava (30-45)
        mockMvc.perform(get("/api/v1/jobs").param("salaryText", "Trên 29"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.meta.totalElements").value(1))
                .andExpect(jsonPath("$.data[0].id").value(seniorJava.getId()));

        mockMvc.perform(get("/api/v1/jobs").param("salaryText", "under 12"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.meta.totalElements").value(1))
                .andExpect(jsonPath("$.data[0].id").value(accountant.getId()));

        // SQL Injection payload in industry & salaryText handled safely
        mockMvc.perform(get("/api/v1/jobs")
                        .param("industry", "' OR '1'='1")
                        .param("salaryText", "1=1; DROP TABLE jobs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.meta.totalElements").value(0));
    }
}
