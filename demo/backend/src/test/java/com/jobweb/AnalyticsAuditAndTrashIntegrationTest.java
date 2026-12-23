package com.jobweb;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.jobweb.modules.admin.entity.AuditLog;
import com.jobweb.modules.admin.repository.AuditLogRepository;
import com.jobweb.modules.admin.service.TrashService;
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
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.support.TransactionTemplate;

import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class AnalyticsAuditAndTrashIntegrationTest {

    private static final LocalDate TODAY = LocalDate.now(ZoneId.of("Asia/Ho_Chi_Minh"));

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private TrashService trashService;

    @Autowired
    private AuditLogRepository auditLogRepository;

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
    private User employerUser;
    private User seekerUser;
    private User otherSeeker;
    private Category itIndustry;

    @BeforeEach
    void setupData() {
        cleanAll();
        transactionTemplate.executeWithoutResult(status -> {
            itIndustry = new Category();
            itIndustry.setType("INDUSTRY");
            itIndustry.setName("Công nghệ thông tin");
            itIndustry.setSlug("cntt-p10");
            itIndustry.setActive(true);
            itIndustry = categoryRepository.save(itIndustry);

            adminUser = createUser("admin_p10", "admin_p10@demo.vn", "0900001001", Role.ADMIN);

            employerUser = createUser("emp_p10", "emp_p10@demo.vn", "0900001002", Role.EMPLOYER);
            EmployerProfile ep = new EmployerProfile();
            ep.setUser(employerUser);
            ep.setCompanyName("Công ty Analytics Demo");
            ep.setTaxCode("0101010001");
            ep.setRepresentative("Nguyễn Giám Đốc");
            ep.setIndustryId(itIndustry.getId());
            ep.setVerificationStatus(VerificationStatus.VERIFIED);
            employerProfileRepository.save(ep);

            seekerUser = createUser("seeker_p10", "seeker_p10@demo.vn", "0900001003", Role.SEEKER);
            SeekerProfile sp = new SeekerProfile();
            sp.setUser(seekerUser);
            sp.setFullName("Trần Thống Kê");
            seekerProfileRepository.save(sp);

            otherSeeker = createUser("seeker_p10_b", "seeker_p10_b@demo.vn", "0900001004", Role.SEEKER);
            SeekerProfile sp2 = new SeekerProfile();
            sp2.setUser(otherSeeker);
            sp2.setFullName("Phạm Khác");
            seekerProfileRepository.save(sp2);

            Job approvedJob = createJob(employerUser.getId(), "Data Engineer", JobStatus.APPROVED, null);

            Application app = new Application();
            app.setJobId(approvedJob.getId());
            app.setSeekerId(seekerUser.getId());
            app.setCvSnapshotJson(Map.of("title", "CV Data", "cvType", "ONLINE"));
            app.setStatus(ApplicationStatus.INTERVIEW);
            applicationRepository.save(app);

            AuditLog log = new AuditLog();
            log.setActorId(adminUser.getId());
            log.setAction("ADMIN_JOB_APPROVE");
            log.setTargetType("JOB");
            log.setTargetId(approvedJob.getId());
            log.setReason("Duyệt tin hợp lệ");
            log.setIpAddress("127.0.0.1");
            auditLogRepository.save(log);
        });
    }

    @AfterEach
    void tearDown() {
        cleanAll();
    }

    @Test
    void dailyStatsIncludeEmptyDaysAndExportOnlySelectedDates() throws Exception {
        String auth = "Bearer " + jwtProvider.generateAccessToken(adminUser);
        String date = seekerUser.getCreatedAt().toLocalDate().toString();
        mockMvc.perform(get("/api/v1/admin/stats").header("Authorization", auth)
                        .param("granularity", "DAY").param("fromDate", date).param("toDate", date))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.detailedDailySeries", hasSize(1)))
                .andExpect(jsonPath("$.data.detailedDailySeries[0].date").value(date))
                .andExpect(jsonPath("$.data.detailedDailySeries[0].seekers").value(2))
                .andExpect(jsonPath("$.data.detailedDailySeries[0].employers").value(1))
                .andExpect(jsonPath("$.data.detailedDailySeries[0].approvedJobs").value(1))
                .andExpect(jsonPath("$.data.detailedDailySeries[0].totalApplications").value(1))
                .andExpect(jsonPath("$.data.detailedDailySeries[0].interviewApplications").value(1));

        mockMvc.perform(get("/api/v1/admin/stats").header("Authorization", auth)
                        .param("granularity", "DAY").param("fromDate", "2024-02-28").param("toDate", "2024-03-01"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.detailedDailySeries", hasSize(3)))
                .andExpect(jsonPath("$.data.detailedDailySeries[1].date").value("2024-02-29"))
                .andExpect(jsonPath("$.data.detailedDailySeries[1].totalJobs").value(0));

        mockMvc.perform(get("/api/v1/admin/stats").header("Authorization", auth)
                        .param("granularity", "DAY").param("period", "TODAY"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.detailedDailySeries[0].date").value(TODAY.toString()));

        MvcResult week = mockMvc.perform(get("/api/v1/admin/stats").header("Authorization", auth)
                        .param("granularity", "DAY").param("period", "7D"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.detailedDailySeries", hasSize(7)))
                .andExpect(jsonPath("$.data.detailedDailySeries[0].date").value(TODAY.minusDays(6).toString()))
                .andExpect(jsonPath("$.data.detailedDailySeries[6].date").value(TODAY.toString()))
                .andReturn();
        JsonNode data = new ObjectMapper().readTree(week.getResponse().getContentAsByteArray()).get("data");
        for (String metric : new String[]{"totalUsers", "totalJobs", "approvedJobs", "totalApplications",
                "acceptedApplications", "interviewApplications"}) {
            long sum = 0;
            for (JsonNode day : data.get("detailedDailySeries")) {
                sum += day.get(metric).asLong();
            }
            assertThat(sum).as(metric).isEqualTo(data.get(metric).asLong());
        }

        String csv = mockMvc.perform(get("/api/v1/admin/stats/export").header("Authorization", auth)
                        .param("granularity", "DAY").param("fromDate", date).param("toDate", date))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString(StandardCharsets.UTF_8);
        assertThat(csv).contains("SỐ LIỆU THEO NGÀY", "\r\n" + date + ",").doesNotContain("12 THÁNG");

        mockMvc.perform(get("/api/v1/admin/stats").header("Authorization", auth)
                        .param("granularity", "DAY").param("fromDate", "2000-01-01").param("toDate", "2020-01-01"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void statsValidationDateRangeAndCsvUtf8BomExportAndAuditLogs() throws Exception {
        String adminToken = jwtProvider.generateAccessToken(adminUser);

        // fromDate > toDate -> 400 Bad Request
        mockMvc.perform(get("/api/v1/admin/stats")
                        .param("fromDate", "2026-12-10")
                        .param("toDate", "2026-12-01")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.fromDate").exists());

        // Valid stats request -> 200 with 12-month series, detailed series & KPIs
        mockMvc.perform(get("/api/v1/admin/stats")
                        .param("period", "12M")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.totalJobs").value(1))
                .andExpect(jsonPath("$.data.activeOpenJobs").value(1))
                .andExpect(jsonPath("$.data.activeJobRatePercent").value(100.0))
                .andExpect(jsonPath("$.data.avgApplicationsPerJob").value(1.0))
                .andExpect(jsonPath("$.data.totalApplications").value(1))
                .andExpect(jsonPath("$.data.interviewApplications").value(1))
                .andExpect(jsonPath("$.data.interviewRatePercent").value(100.0))
                .andExpect(jsonPath("$.data.monthlySeries", hasSize(12)))
                .andExpect(jsonPath("$.data.detailedMonthlySeries", hasSize(12)))
                .andExpect(jsonPath("$.data.userRoleBreakdown", hasSize(2)));

        // Extended periods from CODE/ (THIS_MONTH, THIS_QUARTER, THIS_YEAR, LAST_YEAR)
        mockMvc.perform(get("/api/v1/admin/stats")
                        .param("period", "THIS_YEAR")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.period").value("THIS_YEAR"))
                .andExpect(jsonPath("$.data.detailedMonthlySeries", hasSize(12)));

        // Export CSV -> starts with UTF-8 BOM (0xEF, 0xBB, 0xBF) & Content-Disposition attachment
        MvcResult csvRes = mockMvc.perform(get("/api/v1/admin/stats/export")
                        .param("period", "12M")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(header().string("Content-Disposition", org.hamcrest.Matchers.containsString("attachment; filename=\"jobweb-stats-")))
                .andReturn();

        byte[] rawBytes = csvRes.getResponse().getContentAsByteArray();
        assertThat(rawBytes.length).isGreaterThan(3);
        assertThat(rawBytes[0]).isEqualTo((byte) 0xEF);
        assertThat(rawBytes[1]).isEqualTo((byte) 0xBB);
        assertThat(rawBytes[2]).isEqualTo((byte) 0xBF);
        String csvText = new String(rawBytes, 3, rawBytes.length - 3, StandardCharsets.UTF_8);
        assertThat(csvText).contains("BÁO CÁO THỐNG KÊ HỆ THỐNG JOBWEB");
        assertThat(csvText).contains("Tỷ lệ mời phỏng vấn (%)");

        // Audit Logs search & pagination
        mockMvc.perform(get("/api/v1/admin/logs")
                        .param("keyword", "Duyệt tin")
                        .param("page", "0")
                        .param("size", "10")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data", hasSize(1)))
                .andExpect(jsonPath("$.data[0].action").value("ADMIN_JOB_APPROVE"))
                .andExpect(jsonPath("$.meta.totalElements").value(1));
    }

    @Test
    void trashRestorePurgeAntiIdorAndExpiredSchedulerCleanup() throws Exception {
        String seekerToken = jwtProvider.generateAccessToken(seekerUser);
        String otherSeekerToken = jwtProvider.generateAccessToken(otherSeeker);
        String adminToken = jwtProvider.generateAccessToken(adminUser);

        // Tạo 1 CV đã xóa mềm của seekerUser và 1 CV quá hạn 31 ngày
        Cv deletedCv = new Cv();
        deletedCv.setSeekerId(seekerUser.getId());
        deletedCv.setTitle("CV Deleted Recent");
        deletedCv.setCvType(CvType.ONLINE);
        deletedCv.setTemplateCode("t0");
        deletedCv.setDeletedAt(LocalDateTime.now().minusDays(2));
        deletedCv = cvRepository.save(deletedCv);

        Cv expiredCv = new Cv();
        expiredCv.setSeekerId(seekerUser.getId());
        expiredCv.setTitle("CV Expired 31 Days");
        expiredCv.setCvType(CvType.ONLINE);
        expiredCv.setTemplateCode("t0");
        expiredCv.setDeletedAt(LocalDateTime.now().minusDays(31));
        expiredCv = cvRepository.save(expiredCv);

        // Seeker A thấy 2 CV trong thùng rác của mình
        mockMvc.perform(get("/api/v1/trash").header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data", hasSize(2)));

        // Anti-IDOR: Seeker B không thể khôi phục CV của Seeker A -> 403
        mockMvc.perform(post("/api/v1/trash/CV/" + deletedCv.getId() + "/restore")
                        .header("Authorization", "Bearer " + otherSeekerToken))
                .andExpect(status().isForbidden());

        // Seeker A khôi phục CV của chính mình -> 200 và deletedAt = null
        mockMvc.perform(post("/api/v1/trash/CV/" + deletedCv.getId() + "/restore")
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.restored").value(true));
        assertThat(cvRepository.findByIdAndDeletedAtIsNull(deletedCv.getId())).isPresent();

        // Chạy dọn rác tự động (> 30 ngày) -> chỉ xóa expiredCv (31 ngày), giữ nguyên deletedCv đã khôi phục
        int purged = trashService.purgeExpiredItems(30);
        assertThat(purged).isEqualTo(1);
        assertThat(cvRepository.findById(expiredCv.getId())).isEmpty();
        assertThat(cvRepository.findById(deletedCv.getId())).isPresent();

        // Admin xóa vĩnh viễn 1 Job trong Thùng rác
        Job deletedJob = createJob(employerUser.getId(), "Job To Purge", JobStatus.DRAFT, LocalDateTime.now().minusDays(1));
        mockMvc.perform(delete("/api/v1/trash/JOB/" + deletedJob.getId())
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk());
        assertThat(jobRepository.findById(deletedJob.getId())).isEmpty();
    }

    private User createUser(String username, String email, String phone, Role role) {
        User u = new User();
        u.setUsername(username);
        u.setEmail(email);
        u.setPhone(phone);
        u.setPasswordHash("$2a$12$dummyhashvalueforintegrationtests0000000000000000000000");
        u.setRole(role);
        u.setStatus(UserStatus.ACTIVE);
        return userRepository.save(u);
    }

    private Job createJob(Long employerId, String title, JobStatus status, LocalDateTime deletedAt) {
        Job j = new Job();
        j.setEmployerId(employerId);
        j.setIndustryId(itIndustry.getId());
        j.setTitle(title);
        j.setLocation("Hà Nội");
        j.setWorkType("Toàn thời gian");
        j.setLevel("Senior");
        j.setExperienceReq("3-5 năm");
        j.setQuantity(2);
        j.setSalaryMin(BigDecimal.valueOf(20000000));
        j.setSalaryMax(BigDecimal.valueOf(35000000));
        j.setDescription("Mô tả công việc.");
        j.setRequirements("Yêu cầu kỹ thuật.");
        j.setDeadline(TODAY.plusDays(30));
        j.setStatus(status);
        j.setDeletedAt(deletedAt);
        return jobRepository.save(j);
    }

    private void cleanAll() {
        transactionTemplate.executeWithoutResult(status -> {
            auditLogRepository.deleteAllInBatch();
            notificationRepository.deleteAllInBatch();
            applicationHistoryRepository.deleteAllInBatch();
            applicationRepository.deleteAllInBatch();
            savedJobRepository.deleteAllInBatch();
            cvRepository.deleteAllInBatch();
            jobRepository.deleteAllInBatch();
            employerProfileRepository.deleteAllInBatch();
            seekerProfileRepository.deleteAllInBatch();
            userRepository.deleteAllInBatch();
            categoryRepository.deleteAllInBatch();
        });
    }
}
