package com.jobweb;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.jobweb.modules.application.entity.Application;
import com.jobweb.modules.application.entity.ApplicationStatus;
import com.jobweb.modules.application.repository.ApplicationHistoryRepository;
import com.jobweb.modules.application.repository.ApplicationRepository;
import com.jobweb.modules.cv.repository.CvRepository;
import com.jobweb.modules.job.entity.Job;
import com.jobweb.modules.job.entity.JobStatus;
import com.jobweb.modules.job.repository.JobRepository;
import com.jobweb.modules.job.repository.SavedJobRepository;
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
import com.jobweb.modules.user.repository.SeekerProfileRepository;
import com.jobweb.modules.user.repository.UserRepository;
import com.jobweb.security.JwtProvider;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.support.TransactionTemplate;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class EmployerJobLifecycleIntegrationTest {

    private static final LocalDate TODAY = LocalDate.now(ZoneId.of("Asia/Ho_Chi_Minh"));

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private SavedJobRepository savedJobRepository;

    @Autowired
    private ApplicationHistoryRepository applicationHistoryRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private CvRepository cvRepository;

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
    private User verifiedEmployer;
    private User unverifiedEmployer;
    private User otherEmployer;
    private User seekerUser;
    private Category itIndustry;

    @BeforeEach
    void setupData() {
        cleanAll();
        transactionTemplate.executeWithoutResult(status -> {
            itIndustry = new Category();
            itIndustry.setType("INDUSTRY");
            itIndustry.setName("Công nghệ thông tin");
            itIndustry.setSlug("cntt-p7");
            itIndustry.setActive(true);
            itIndustry = categoryRepository.save(itIndustry);

            adminUser = createUser("admin_p7", "admin_p7@demo.vn", "0900000701", Role.ADMIN, UserStatus.ACTIVE);
            seekerUser = createUser("seeker_p7", "seeker_p7@demo.vn", "0900000702", Role.SEEKER, UserStatus.ACTIVE);

            verifiedEmployer = createUser("emp_v_p7", "emp_v_p7@demo.vn", "0900000703", Role.EMPLOYER, UserStatus.ACTIVE);
            saveEmployerProfile(verifiedEmployer, "Công ty Đã Xác Minh", "0107777701", VerificationStatus.VERIFIED);

            unverifiedEmployer = createUser("emp_p_p7", "emp_p_p7@demo.vn", "0900000704", Role.EMPLOYER, UserStatus.ACTIVE);
            saveEmployerProfile(unverifiedEmployer, "Công ty Chờ Duyệt", "0107777702", VerificationStatus.PENDING);

            otherEmployer = createUser("emp_o_p7", "emp_o_p7@demo.vn", "0900000705", Role.EMPLOYER, UserStatus.ACTIVE);
            saveEmployerProfile(otherEmployer, "Công ty Khác", "0107777703", VerificationStatus.VERIFIED);
        });
    }

    @AfterEach
    void tearDown() {
        cleanAll();
    }

    private void cleanAll() {
        transactionTemplate.executeWithoutResult(status -> {
            applicationHistoryRepository.deleteAllInBatch();
            applicationRepository.deleteAllInBatch();
            savedJobRepository.deleteAllInBatch();
            cvRepository.deleteAllInBatch();
            jobRepository.deleteAllInBatch();
            notificationRepository.deleteAllInBatch();
            employerProfileRepository.deleteAllInBatch();
            seekerProfileRepository.deleteAllInBatch();
            userRepository.deleteAllInBatch();
            categoryRepository.deleteAllInBatch();
        });
    }

    @Test
    void unverifiedEmployerAndSeekerBlocked403OnCreateAndValidationReturns400() throws Exception {
        String unverifiedToken = jwtProvider.generateAccessToken(unverifiedEmployer);
        String verifiedToken = jwtProvider.generateAccessToken(verifiedEmployer);
        String seekerToken = jwtProvider.generateAccessToken(seekerUser);

        // Unverified employer blocked (403)
        mockMvc.perform(post("/api/v1/employer/jobs")
                        .header("Authorization", "Bearer " + unverifiedToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validJobPayload("Java Dev", true))))
                .andExpect(status().isForbidden());

        // Seeker blocked (403)
        mockMvc.perform(post("/api/v1/employer/jobs")
                        .header("Authorization", "Bearer " + seekerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validJobPayload("Java Dev", true))))
                .andExpect(status().isForbidden());

        // Invalid salaryMax < salaryMin and past deadline -> 400
        Map<String, Object> invalidPayload = validJobPayload("Bad Salary Job", false);
        invalidPayload.put("salaryMin", 30_000_000);
        invalidPayload.put("salaryMax", 15_000_000);
        invalidPayload.put("deadline", TODAY.minusDays(1).toString());

        mockMvc.perform(post("/api/v1/employer/jobs")
                        .header("Authorization", "Bearer " + verifiedToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidPayload)))
                .andExpect(status().isBadRequest());
    }

    @Test
    void editingApprovedJobResetsToPendingAndNotifiesAdminAndBlocksIdor() throws Exception {
        String verifiedToken = jwtProvider.generateAccessToken(verifiedEmployer);
        String otherToken = jwtProvider.generateAccessToken(otherEmployer);

        Job approvedJob = createSeededJob(verifiedEmployer.getId(), "Senior Spring Boot", JobStatus.APPROVED);

        // Other employer cannot edit (Anti-IDOR 403)
        mockMvc.perform(put("/api/v1/employer/jobs/" + approvedJob.getId())
                        .header("Authorization", "Bearer " + otherToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validJobPayload("Hacked Title", true))))
                .andExpect(status().isForbidden());

        // Owner edits APPROVED job -> automatically resets to PENDING & notifies Admin
        mockMvc.perform(put("/api/v1/employer/jobs/" + approvedJob.getId())
                        .header("Authorization", "Bearer " + verifiedToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validJobPayload("Senior Spring Boot (Updated)", false))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.title").value("Senior Spring Boot (Updated)"))
                .andExpect(jsonPath("$.data.status").value("PENDING"));

        List<Notification> adminNotifs = notificationRepository.findByUserIdOrderByCreatedAtDesc(adminUser.getId());
        assertThat(adminNotifs).isNotEmpty();
        assertThat(adminNotifs.get(0).getType()).isEqualTo("JOB_MODERATION_PENDING");
        assertThat(adminNotifs.get(0).getContent()).contains("Senior Spring Boot (Updated)");
    }

    @Test
    void deleteJobWithApplicationsClosesInsteadOfDeletingAndListReturnsCounts() throws Exception {
        String verifiedToken = jwtProvider.generateAccessToken(verifiedEmployer);

        Job jobWithApp = createSeededJob(verifiedEmployer.getId(), "Backend With Candidate", JobStatus.APPROVED);
        Job jobNoApp = createSeededJob(verifiedEmployer.getId(), "Draft Without Candidate", JobStatus.DRAFT);

        transactionTemplate.executeWithoutResult(status -> {
            Application app = new Application();
            app.setJobId(jobWithApp.getId());
            app.setSeekerId(seekerUser.getId());
            app.setCvSnapshotJson(Map.of("title", "Snapshot CV"));
            app.setStatus(ApplicationStatus.SUBMITTED);
            applicationRepository.save(app);
        });

        // GET /api/v1/employer/jobs returns viewCount and applicationCount
        mockMvc.perform(get("/api/v1/employer/jobs")
                        .header("Authorization", "Bearer " + verifiedToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.length()").value(2));

        // DELETE job WITH application -> converts to CLOSED instead of soft-deleting
        mockMvc.perform(delete("/api/v1/employer/jobs/" + jobWithApp.getId())
                        .header("Authorization", "Bearer " + verifiedToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.action").value("CLOSED"))
                .andExpect(jsonPath("$.data.status").value("CLOSED"))
                .andExpect(jsonPath("$.data.applicationCount").value(1));

        Job reloadedWithApp = jobRepository.findById(jobWithApp.getId()).orElseThrow();
        assertThat(reloadedWithApp.getStatus()).isEqualTo(JobStatus.CLOSED);
        assertThat(reloadedWithApp.getDeletedAt()).isNull();

        // DELETE job WITHOUT application -> soft-deleted into Trash
        mockMvc.perform(delete("/api/v1/employer/jobs/" + jobNoApp.getId())
                        .header("Authorization", "Bearer " + verifiedToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.action").value("SOFT_DELETED"));

        Job reloadedNoApp = jobRepository.findById(jobNoApp.getId()).orElseThrow();
        assertThat(reloadedNoApp.getDeletedAt()).isNotNull();

        // PATCH /close works cleanly
        Job anotherJob = createSeededJob(verifiedEmployer.getId(), "Open To Close", JobStatus.APPROVED);
        mockMvc.perform(patch("/api/v1/employer/jobs/" + anotherJob.getId() + "/close")
                        .header("Authorization", "Bearer " + verifiedToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.status").value("CLOSED"));
    }

    private Map<String, Object> validJobPayload(String title, boolean submitForReview) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("title", title);
        m.put("industryId", itIndustry.getId());
        m.put("location", "Hà Nội");
        m.put("workType", "Toàn thời gian");
        m.put("level", "Trưởng nhóm (Senior)");
        m.put("experienceReq", "3-5 năm");
        m.put("quantity", 2);
        m.put("salaryMin", 20_000_000);
        m.put("salaryMax", 35_000_000);
        m.put("description", "Phát triển hệ thống Backend chuẩn Production");
        m.put("requirements", "Thành thạo Java 21, Spring Boot 3, MySQL 8");
        m.put("benefits", "Thưởng tháng 13, bảo hiểm sức khỏe");
        m.put("deadline", TODAY.plusDays(30).toString());
        m.put("submitForReview", submitForReview);
        return m;
    }

    private User createUser(String username, String email, String phone, Role role, UserStatus status) {
        User u = new User();
        u.setUsername(username);
        u.setEmail(email);
        u.setPhone(phone);
        u.setPasswordHash("$2a$12$abcdefghijklmnopqrstuuABCDEFGHIJKLMNOPQRSTUVWXYZ01234");
        u.setRole(role);
        u.setStatus(status);
        return userRepository.save(u);
    }

    private void saveEmployerProfile(User user, String companyName, String taxCode, VerificationStatus verificationStatus) {
        EmployerProfile ep = new EmployerProfile();
        ep.setUser(user);
        ep.setCompanyName(companyName);
        ep.setTaxCode(taxCode);
        ep.setVerificationStatus(verificationStatus);
        employerProfileRepository.save(ep);
    }

    private Job createSeededJob(Long employerId, String title, JobStatus status) {
        Job job = new Job();
        job.setEmployerId(employerId);
        job.setIndustryId(itIndustry.getId());
        job.setTitle(title);
        job.setLocation("Hà Nội");
        job.setWorkType("Toàn thời gian");
        job.setLevel("Trưởng nhóm (Senior)");
        job.setExperienceReq("3-5 năm");
        job.setQuantity(2);
        job.setSalaryMin(BigDecimal.valueOf(20_000_000));
        job.setSalaryMax(BigDecimal.valueOf(35_000_000));
        job.setDescription("Mô tả công việc");
        job.setRequirements("Yêu cầu kỹ năng");
        job.setBenefits("Quyền lợi hấp dẫn");
        job.setDeadline(TODAY.plusDays(20));
        job.setStatus(status);
        job.setViewCount(12L);
        return jobRepository.save(job);
    }
}
