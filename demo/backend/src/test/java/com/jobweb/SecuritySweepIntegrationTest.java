package com.jobweb;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.jobweb.modules.admin.repository.AuditLogRepository;
import com.jobweb.modules.application.entity.Application;
import com.jobweb.modules.application.entity.ApplicationStatus;
import com.jobweb.modules.application.repository.ApplicationHistoryRepository;
import com.jobweb.modules.application.repository.ApplicationRepository;
import com.jobweb.modules.cv.entity.Cv;
import com.jobweb.modules.cv.entity.CvType;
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
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.support.TransactionTemplate;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.List;
import java.util.Map;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class SecuritySweepIntegrationTest {

    private static final LocalDate TODAY = LocalDate.now(ZoneId.of("Asia/Ho_Chi_Minh"));

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private AuditLogRepository auditLogRepository;

    @Autowired
    private ApplicationHistoryRepository applicationHistoryRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private SavedJobRepository savedJobRepository;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private CvRepository cvRepository;

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private EmployerProfileRepository employerProfileRepository;

    @Autowired
    private SeekerProfileRepository seekerProfileRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private JwtProvider jwtProvider;

    @Autowired
    private TransactionTemplate transactionTemplate;

    private User admin;
    private User employerA;
    private User employerB;
    private User seekerA;
    private User seekerB;
    private Category industry;
    private Job employerAJob;
    private Cv seekerACv;
    private Cv seekerATrashedCv;
    private Application seekerAApp;
    private Notification seekerANotif;

    @BeforeEach
    void setup() {
        cleanAll();
        transactionTemplate.executeWithoutResult(status -> {
            industry = new Category();
            industry.setType("INDUSTRY");
            industry.setName("Công nghệ thông tin");
            industry.setSlug("cong-nghe-thong-tin-p11");
            industry.setActive(true);
            industry = categoryRepository.save(industry);

            admin = createUser("admin_p11", "admin_p11@demo.vn", "0911000001", Role.ADMIN);
            employerA = createUser("emp_p11_a", "emp_p11_a@demo.vn", "0911000002", Role.EMPLOYER);
            employerB = createUser("emp_p11_b", "emp_p11_b@demo.vn", "0911000003", Role.EMPLOYER);
            seekerA = createUser("seeker_p11_a", "seeker_p11_a@demo.vn", "0911000004", Role.SEEKER);
            seekerB = createUser("seeker_p11_b", "seeker_p11_b@demo.vn", "0911000005", Role.SEEKER);

            createEmployerProfile(employerA, "Alpha Tech JSC", "1100000001");
            createEmployerProfile(employerB, "Beta Soft Co", "1100000002");
            createSeekerProfile(seekerA, "Nguyễn Văn A");
            createSeekerProfile(seekerB, "Trần Thị B");

            employerAJob = new Job();
            employerAJob.setEmployerId(employerA.getId());
            employerAJob.setIndustryId(industry.getId());
            employerAJob.setTitle("Security Auditor Java");
            employerAJob.setLocation("Hà Nội");
            employerAJob.setWorkType("Toàn thời gian");
            employerAJob.setLevel("Senior");
            employerAJob.setQuantity(2);
            employerAJob.setSalaryMin(BigDecimal.valueOf(25_000_000));
            employerAJob.setSalaryMax(BigDecimal.valueOf(40_000_000));
            employerAJob.setDescription("Phân tích và kiểm thử bảo mật ứng dụng Web.");
            employerAJob.setRequirements("Java 21, Spring Security, OWASP Top 10.");
            employerAJob.setDeadline(TODAY.plusDays(30));
            employerAJob.setStatus(JobStatus.APPROVED);
            employerAJob = jobRepository.save(employerAJob);

            seekerACv = new Cv();
            seekerACv.setSeekerId(seekerA.getId());
            seekerACv.setTitle("CV Seeker A");
            seekerACv.setCvType(CvType.ONLINE);
            seekerACv.setTemplateCode("t0");
            seekerACv.setDefault(true);
            seekerACv.setPublic(false);
            seekerACv = cvRepository.save(seekerACv);

            seekerATrashedCv = new Cv();
            seekerATrashedCv.setSeekerId(seekerA.getId());
            seekerATrashedCv.setTitle("CV Seeker A Trashed");
            seekerATrashedCv.setCvType(CvType.ONLINE);
            seekerATrashedCv.setTemplateCode("t0");
            seekerATrashedCv.setDeletedAt(LocalDateTime.now().minusDays(2));
            seekerATrashedCv = cvRepository.save(seekerATrashedCv);

            seekerAApp = new Application();
            seekerAApp.setJobId(employerAJob.getId());
            seekerAApp.setSeekerId(seekerA.getId());
            seekerAApp.setCvId(seekerACv.getId());
            seekerAApp.setCvSnapshotJson(Map.of("title", "CV Seeker A", "cvType", "ONLINE"));
            seekerAApp.setStatus(ApplicationStatus.SUBMITTED);
            seekerAApp = applicationRepository.save(seekerAApp);

            seekerANotif = new Notification();
            seekerANotif.setUserId(seekerA.getId());
            seekerANotif.setType("SYSTEM_WELCOME");
            seekerANotif.setTitle("Chào mừng A");
            seekerANotif.setContent("Nội dung thông báo riêng của A.");
            seekerANotif.setRead(false);
            seekerANotif = notificationRepository.save(seekerANotif);
        });
    }

    @AfterEach
    void tearDown() {
        cleanAll();
    }

    private void cleanAll() {
        transactionTemplate.executeWithoutResult(status -> {
            auditLogRepository.deleteAllInBatch();
            applicationHistoryRepository.deleteAllInBatch();
            applicationRepository.deleteAllInBatch();
            savedJobRepository.deleteAllInBatch();
            notificationRepository.deleteAllInBatch();
            jobRepository.deleteAllInBatch();
            cvRepository.deleteAllInBatch();
            employerProfileRepository.deleteAllInBatch();
            seekerProfileRepository.deleteAllInBatch();
            userRepository.deleteAllInBatch();
            categoryRepository.deleteAllInBatch();
        });
    }

    private User createUser(String username, String email, String phone, Role role) {
        User u = new User();
        u.setUsername(username);
        u.setEmail(email);
        u.setPhone(phone);
        u.setPasswordHash("$2a$12$RXHhqbJ0vHRNk3.8LUy3oe/SBvqZP4mZeutUQ2AbbUSuPDf8CnCSK");
        u.setRole(role);
        u.setStatus(UserStatus.ACTIVE);
        return userRepository.save(u);
    }

    private void createEmployerProfile(User u, String name, String taxCode) {
        EmployerProfile ep = new EmployerProfile();
        ep.setUser(u);
        ep.setCompanyName(name);
        ep.setTaxCode(taxCode);
        ep.setVerificationStatus(VerificationStatus.VERIFIED);
        employerProfileRepository.save(ep);
    }

    private void createSeekerProfile(User u, String fullName) {
        SeekerProfile sp = new SeekerProfile();
        sp.setUser(u);
        sp.setFullName(fullName);
        seekerProfileRepository.save(sp);
    }

    @Test
    void unauthenticatedRequestsToAllProtectedEndpointsShouldReturn401() throws Exception {
        List<String> protectedGetPaths = List.of(
                "/api/v1/auth/me",
                "/api/v1/seeker/profile",
                "/api/v1/seeker/cvs",
                "/api/v1/seeker/saved-jobs",
                "/api/v1/seeker/applications",
                "/api/v1/employer/company",
                "/api/v1/employer/jobs",
                "/api/v1/employer/applications",
                "/api/v1/employer/talents",
                "/api/v1/admin/users",
                "/api/v1/admin/jobs",
                "/api/v1/admin/categories",
                "/api/v1/admin/stats",
                "/api/v1/admin/stats/export",
                "/api/v1/admin/logs",
                "/api/v1/notifications",
                "/api/v1/trash"
        );

        for (String path : protectedGetPaths) {
            mockMvc.perform(get(path))
                    .andExpect(status().isUnauthorized());
        }
    }

    @Test
    void crossRoleRbacMatrixShouldBlockUnauthorizedRolesWith403() throws Exception {
        String seekerToken = jwtProvider.generateAccessToken(seekerA);
        String employerToken = jwtProvider.generateAccessToken(employerA);
        String adminToken = jwtProvider.generateAccessToken(admin);

        // SEEKER blocked from Employer & Admin endpoints
        for (String path : List.of(
                "/api/v1/employer/company",
                "/api/v1/employer/jobs",
                "/api/v1/employer/applications",
                "/api/v1/employer/talents",
                "/api/v1/admin/users",
                "/api/v1/admin/jobs",
                "/api/v1/admin/categories",
                "/api/v1/admin/stats",
                "/api/v1/admin/logs"
        )) {
            mockMvc.perform(get(path).header("Authorization", "Bearer " + seekerToken))
                    .andExpect(status().isForbidden());
        }

        // EMPLOYER blocked from Seeker & Admin endpoints
        for (String path : List.of(
                "/api/v1/seeker/profile",
                "/api/v1/seeker/cvs",
                "/api/v1/seeker/saved-jobs",
                "/api/v1/seeker/applications",
                "/api/v1/admin/users",
                "/api/v1/admin/jobs",
                "/api/v1/admin/categories",
                "/api/v1/admin/stats",
                "/api/v1/admin/logs"
        )) {
            mockMvc.perform(get(path).header("Authorization", "Bearer " + employerToken))
                    .andExpect(status().isForbidden());
        }

        // ADMIN blocked from Seeker & Employer personal workspace endpoints
        for (String path : List.of(
                "/api/v1/seeker/profile",
                "/api/v1/seeker/cvs",
                "/api/v1/employer/company",
                "/api/v1/employer/jobs"
        )) {
            mockMvc.perform(get(path).header("Authorization", "Bearer " + adminToken))
                    .andExpect(status().isForbidden());
        }
    }

    @Test
    void antiIdorChecksShouldBlockCrossUserOperationsAcrossAllModules() throws Exception {
        String seekerBToken = jwtProvider.generateAccessToken(seekerB);
        String employerBToken = jwtProvider.generateAccessToken(employerB);

        // Seeker B cannot mark Seeker A's notification as read
        mockMvc.perform(patch("/api/v1/notifications/" + seekerANotif.getId() + "/read")
                        .header("Authorization", "Bearer " + seekerBToken))
                .andExpect(status().isForbidden());

        // Seeker B cannot view or withdraw Seeker A's application
        mockMvc.perform(get("/api/v1/seeker/applications/" + seekerAApp.getId())
                        .header("Authorization", "Bearer " + seekerBToken))
                .andExpect(status().isForbidden());
        mockMvc.perform(patch("/api/v1/seeker/applications/" + seekerAApp.getId() + "/withdraw")
                        .header("Authorization", "Bearer " + seekerBToken))
                .andExpect(status().isForbidden());

        // Seeker B cannot purge Seeker A's trashed CV or restore any USER
        mockMvc.perform(delete("/api/v1/trash/CV/" + seekerATrashedCv.getId())
                        .header("Authorization", "Bearer " + seekerBToken))
                .andExpect(status().isForbidden());
        mockMvc.perform(post("/api/v1/trash/USER/" + seekerA.getId() + "/restore")
                        .header("Authorization", "Bearer " + seekerBToken))
                .andExpect(status().isForbidden());

        // Employer B cannot close or delete Employer A's job
        mockMvc.perform(patch("/api/v1/employer/jobs/" + employerAJob.getId() + "/close")
                        .header("Authorization", "Bearer " + employerBToken))
                .andExpect(status().isForbidden());
        mockMvc.perform(delete("/api/v1/employer/jobs/" + employerAJob.getId())
                        .header("Authorization", "Bearer " + employerBToken))
                .andExpect(status().isForbidden());

        // Employer B cannot list applications for Employer A's job or update application status
        mockMvc.perform(get("/api/v1/employer/applications")
                        .param("jobId", String.valueOf(employerAJob.getId()))
                        .header("Authorization", "Bearer " + employerBToken))
                .andExpect(status().isForbidden());
        mockMvc.perform(patch("/api/v1/employer/applications/" + seekerAApp.getId() + "/status")
                        .header("Authorization", "Bearer " + employerBToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("status", "REVIEWING"))))
                .andExpect(status().isForbidden());
    }

    @Test
    void securityHeadersWebsiteUrlValidationAndSqlInjectionSafetyShouldPass() throws Exception {
        String employerAToken = jwtProvider.generateAccessToken(employerA);

        // 1. Security headers present on public health endpoint
        mockMvc.perform(get("/api/v1/health"))
                .andExpect(status().isOk())
                .andExpect(header().string("X-Content-Type-Options", "nosniff"))
                .andExpect(header().string("X-Frame-Options", "DENY"))
                .andExpect(header().string("Referrer-Policy", "strict-origin-when-cross-origin"));

        // 2. Reject javascript: URL in company website (XSS defense-in-depth)
        Map<String, Object> maliciousCompany = Map.of(
                "companyName", "Alpha Tech JSC",
                "taxCode", "1100000001",
                "website", "javascript:alert(document.cookie)"
        );
        mockMvc.perform(put("/api/v1/employer/company")
                        .header("Authorization", "Bearer " + employerAToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(maliciousCompany)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.website").isNotEmpty());

        // 3. Accept valid https:// website URL
        Map<String, Object> validCompany = Map.of(
                "companyName", "Alpha Tech JSC",
                "taxCode", "1100000001",
                "website", "https://alphatech.demo.vn"
        );
        mockMvc.perform(put("/api/v1/employer/company")
                        .header("Authorization", "Bearer " + employerAToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validCompany)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.website").value("https://alphatech.demo.vn"));

        // 4. SQL Injection payload in public job search keyword handled safely by bound parameters
        mockMvc.perform(get("/api/v1/jobs")
                        .param("keyword", "' OR '1'='1'; DROP TABLE jobs; --"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));
    }
}
