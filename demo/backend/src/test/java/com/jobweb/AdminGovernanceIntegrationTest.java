package com.jobweb;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.jobweb.modules.admin.entity.AuditLog;
import com.jobweb.modules.admin.repository.AuditLogRepository;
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
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.support.TransactionTemplate;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.ZoneId;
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
class AdminGovernanceIntegrationTest {

    private static final LocalDate TODAY = LocalDate.now(ZoneId.of("Asia/Ho_Chi_Minh"));

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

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
    private Category itIndustry;

    @BeforeEach
    void setupData() {
        cleanAll();
        transactionTemplate.executeWithoutResult(status -> {
            itIndustry = new Category();
            itIndustry.setType("INDUSTRY");
            itIndustry.setName("Công nghệ thông tin");
            itIndustry.setSlug("cntt-p9");
            itIndustry.setActive(true);
            itIndustry = categoryRepository.save(itIndustry);

            adminUser = createUser("admin_p9", "admin_p9@demo.vn", "0900000901", Role.ADMIN);

            employerUser = createUser("emp_p9", "emp_p9@demo.vn", "0900000902", Role.EMPLOYER);
            EmployerProfile ep = new EmployerProfile();
            ep.setUser(employerUser);
            ep.setCompanyName("Công ty Demo Phase 9");
            ep.setTaxCode("0109990001");
            ep.setRepresentative("Nguyễn Văn A");
            ep.setIndustryId(itIndustry.getId());
            ep.setVerificationStatus(VerificationStatus.PENDING);
            employerProfileRepository.save(ep);

            seekerUser = createUser("seeker_p9", "seeker_p9@demo.vn", "0900000903", Role.SEEKER);
            SeekerProfile sp = new SeekerProfile();
            sp.setUser(seekerUser);
            sp.setFullName("Lê Ứng Viên");
            sp.setAddress("Hà Nội");
            seekerProfileRepository.save(sp);
        });
    }

    @AfterEach
    void tearDown() {
        cleanAll();
    }

    @Test
    void nonAdminRolesBlocked403OnAllAdminEndpoints() throws Exception {
        String seekerToken = jwtProvider.generateAccessToken(seekerUser);
        String employerToken = jwtProvider.generateAccessToken(employerUser);

        mockMvc.perform(get("/api/v1/admin/users").header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isForbidden());
        mockMvc.perform(get("/api/v1/admin/jobs").header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isForbidden());
        mockMvc.perform(get("/api/v1/admin/categories").header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isForbidden());
        mockMvc.perform(get("/api/v1/admin/users").header("Authorization", "Bearer " + employerToken))
                .andExpect(status().isForbidden());
    }

    @Test
    void jobModerationRequiresReasonForRejectAndHideAndWritesAuditLogs() throws Exception {
        String adminToken = jwtProvider.generateAccessToken(adminUser);

        Job pendingJob = createJob(employerUser.getId(), "Senior DevOps Engineer", JobStatus.PENDING);

        // Từ chối thiếu lý do -> 400
        mockMvc.perform(patch("/api/v1/admin/jobs/" + pendingJob.getId() + "/moderate")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("action", "REJECT", "reason", "   "))))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.reason").exists());

        // Duyệt tin -> 200 APPROVED + tạo notification + audit log
        mockMvc.perform(patch("/api/v1/admin/jobs/" + pendingJob.getId() + "/moderate")
                        .header("Authorization", "Bearer " + adminToken)
                        .header("X-Forwarded-For", "192.168.10.25")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("action", "APPROVE"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.status").value("APPROVED"));

        // Ẩn tin thiếu lý do -> 400
        mockMvc.perform(patch("/api/v1/admin/jobs/" + pendingJob.getId() + "/moderate")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("action", "HIDE"))))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.reason").exists());

        // Ẩn tin có lý do -> 200 HIDDEN
        mockMvc.perform(patch("/api/v1/admin/jobs/" + pendingJob.getId() + "/moderate")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "action", "HIDE",
                                "reason", "Nội dung tin vi phạm quy định mức lương minh bạch."
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.status").value("HIDDEN"))
                .andExpect(jsonPath("$.data.moderationReason").value("Nội dung tin vi phạm quy định mức lương minh bạch."));

        // Hiện lại tin -> 200 APPROVED
        mockMvc.perform(patch("/api/v1/admin/jobs/" + pendingJob.getId() + "/moderate")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("action", "UNHIDE"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.status").value("APPROVED"));

        // Kiểm tra Audit Logs được sinh ra chính xác
        List<AuditLog> jobLogs = auditLogRepository.findByTargetTypeAndTargetIdOrderByCreatedAtDescIdDesc("JOB", pendingJob.getId());
        assertThat(jobLogs).hasSize(3);
        assertThat(jobLogs.stream().map(AuditLog::getAction).toList())
                .containsExactly("ADMIN_JOB_UNHIDE", "ADMIN_JOB_HIDE", "ADMIN_JOB_APPROVE");
        assertThat(jobLogs.get(2).getIpAddress()).isEqualTo("192.168.10.25");
        assertThat(jobLogs.get(1).getReason()).contains("mức lương minh bạch");

        // Kiểm tra thông báo gửi cho NTD
        List<Notification> empNotifs = notificationRepository.findByUserIdOrderByCreatedAtDesc(employerUser.getId());
        assertThat(empNotifs).hasSize(3);
    }

    @Test
    void userEmployerManagementAndCategoriesCrudWriteAuditLogs() throws Exception {
        String adminToken = jwtProvider.generateAccessToken(adminUser);

        // Tạo 1 tin của employer để kiểm tra cảnh báo khi xóa mềm
        createJob(employerUser.getId(), "Java Developer", JobStatus.APPROVED);

        // Xác minh NTD -> VERIFIED
        mockMvc.perform(patch("/api/v1/admin/users/" + employerUser.getId() + "/verify")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "verificationStatus", "VERIFIED",
                                "reason", "Đã kiểm tra GPKD và MST hợp lệ."
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.verificationStatus").value("VERIFIED"));

        // Khóa tài khoản NTD -> LOCKED
        mockMvc.perform(patch("/api/v1/admin/users/" + employerUser.getId() + "/lock")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "locked", true,
                                "reason", "Tạm khóa để xác minh khiếu nại."
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.status").value("LOCKED"));

        // Không cho phép Admin tự xóa mình -> 400
        mockMvc.perform(delete("/api/v1/admin/users/" + adminUser.getId())
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isBadRequest());

        // Xóa mềm NTD -> trả cảnh báo có 1 tin tuyển dụng liên quan
        mockMvc.perform(delete("/api/v1/admin/users/" + employerUser.getId())
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.relatedJobsCount").value(1))
                .andExpect(jsonPath("$.data.warningMessage").exists());

        // Categories CRUD
        MvcResult createCatRes = mockMvc.perform(post("/api/v1/admin/categories")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "type", "INDUSTRY",
                                "name", "Trí tuệ nhân tạo",
                                "active", true
                        ))))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.slug").value("industry-tri-tue-nhan-tao"))
                .andReturn();
        JsonNode catNode = objectMapper.readTree(createCatRes.getResponse().getContentAsString());
        Long catId = catNode.path("data").path("id").asLong();

        // Cập nhật danh mục
        mockMvc.perform(put("/api/v1/admin/categories/" + catId)
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "type", "INDUSTRY",
                                "name", "Trí tuệ nhân tạo (AI)",
                                "slug", "industry-tri-tue-nhan-tao",
                                "active", false
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.active").value(false));

        // Xóa danh mục
        mockMvc.perform(delete("/api/v1/admin/categories/" + catId)
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk());

        // Kiểm tra Audit Logs tổng hợp (verify + lock + delete user + create/update/delete category = 6 logs)
        List<AuditLog> allLogs = auditLogRepository.findAllByOrderByCreatedAtDescIdDesc();
        assertThat(allLogs).hasSize(6);
        assertThat(allLogs.stream().map(AuditLog::getAction).toList())
                .containsExactly(
                        "ADMIN_DELETE_CATEGORY",
                        "ADMIN_UPDATE_CATEGORY",
                        "ADMIN_CREATE_CATEGORY",
                        "ADMIN_SOFT_DELETE_USER",
                        "ADMIN_LOCK_USER",
                        "ADMIN_VERIFY_EMPLOYER"
                );
    }

    @Test
    void adminUpdateUserShouldPersistGenderAndDobForSeekerAndEmployerAndRejectFutureDob() throws Exception {
        String adminToken = jwtProvider.generateAccessToken(adminUser);
        String seekerToken = jwtProvider.generateAccessToken(seekerUser);

        // 1. Admin cập nhật giới tính & ngày sinh cho Seeker -> đồng bộ sang seeker_profiles
        mockMvc.perform(put("/api/v1/admin/users/" + seekerUser.getId())
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "email", "seeker_p9@demo.vn",
                                "phone", "0900000903",
                                "fullName", "Lê Ứng Viên Updated",
                                "gender", "Nữ",
                                "dob", "1998-05-20",
                                "address", "Đà Nẵng",
                                "reason", "Cập nhật giới tính và ngày sinh cho ứng viên"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.gender").value("Nữ"))
                .andExpect(jsonPath("$.data.dob").value("1998-05-20"))
                .andExpect(jsonPath("$.data.fullName").value("Lê Ứng Viên Updated"));

        mockMvc.perform(get("/api/v1/seeker/profile")
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.gender").value("Nữ"))
                .andExpect(jsonPath("$.data.dob").value("1998-05-20"));

        // 2. Admin cập nhật thông tin cho Employer (Nhà tuyển dụng không có giới tính & ngày sinh -> luôn null)
        mockMvc.perform(put("/api/v1/admin/users/" + employerUser.getId())
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "email", "emp_p9@demo.vn",
                                "phone", "0900000902",
                                "companyName", "Công ty Demo Phase 9",
                                "representative", "Nguyễn Văn A",
                                "gender", "Nam",
                                "dob", "1990-01-15",
                                "address", "TP. Hồ Chí Minh",
                                "reason", "Cập nhật thông tin đại diện doanh nghiệp"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.gender").doesNotExist())
                .andExpect(jsonPath("$.data.dob").doesNotExist());

        // 3. Ngày sinh ở tương lai -> 400 Bad Request + errors.dob
        mockMvc.perform(put("/api/v1/admin/users/" + seekerUser.getId())
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "email", "seeker_p9@demo.vn",
                                "phone", "0900000903",
                                "gender", "Nữ",
                                "dob", TODAY.plusDays(1).toString()
                        ))))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.dob").exists());

        // 4. Giới tính không hợp lệ -> 400 Bad Request + errors.gender
        mockMvc.perform(put("/api/v1/admin/users/" + seekerUser.getId())
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "email", "seeker_p9@demo.vn",
                                "phone", "0900000903",
                                "gender", "InvalidGender"
                        ))))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.gender").exists());

        // 5. Kiểm tra Audit Log được ghi lại
        List<AuditLog> seekerLogs = auditLogRepository.findByTargetTypeAndTargetIdOrderByCreatedAtDescIdDesc("USER", seekerUser.getId());
        assertThat(seekerLogs).hasSize(1);
        assertThat(seekerLogs.get(0).getAction()).isEqualTo("ADMIN_UPDATE_USER");

        List<AuditLog> employerLogs = auditLogRepository.findByTargetTypeAndTargetIdOrderByCreatedAtDescIdDesc("USER", employerUser.getId());
        assertThat(employerLogs).hasSize(1);
        assertThat(employerLogs.get(0).getAction()).isEqualTo("ADMIN_UPDATE_USER");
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

    @Test
    void adminDeleteJobShouldSoftDeleteNotifyEmployerAndRecordAuditLog() throws Exception {
        String adminToken = jwtProvider.generateAccessToken(adminUser);
        String employerToken = jwtProvider.generateAccessToken(employerUser);
        String seekerToken = jwtProvider.generateAccessToken(seekerUser);
        Job jobToDelete = createJob(employerUser.getId(), "Tin tuyển dụng vi phạm", JobStatus.PENDING);

        // Chặn Seeker và Employer gọi DELETE /api/v1/admin/jobs/{id} -> 403
        mockMvc.perform(delete("/api/v1/admin/jobs/" + jobToDelete.getId())
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isForbidden());
        mockMvc.perform(delete("/api/v1/admin/jobs/" + jobToDelete.getId())
                        .header("Authorization", "Bearer " + employerToken))
                .andExpect(status().isForbidden());

        // Admin xóa mềm tin tuyển dụng kèm lý do
        mockMvc.perform(delete("/api/v1/admin/jobs/" + jobToDelete.getId())
                        .param("reason", "Tin tuyển dụng vi phạm quy định nội dung.")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));

        Job deleted = jobRepository.findById(jobToDelete.getId()).orElseThrow();
        assertThat(deleted.getDeletedAt()).isNotNull();
        assertThat(deleted.getModerationReason()).isEqualTo("Tin tuyển dụng vi phạm quy định nội dung.");

        // Không còn xuất hiện trong danh sách kiểm duyệt active
        mockMvc.perform(get("/api/v1/admin/jobs")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data[?(@.id == " + jobToDelete.getId() + ")]").isEmpty());

        // Đã gửi thông báo cho NTD và ghi Audit Log ADMIN_DELETE_JOB
        assertThat(notificationRepository.findAll())
                .anyMatch(n -> employerUser.getId().equals(n.getUserId())
                        && "JOB_DELETED_BY_ADMIN".equals(n.getType()));
        assertThat(auditLogRepository.findAllByOrderByCreatedAtDescIdDesc())
                .anyMatch(log -> "ADMIN_DELETE_JOB".equals(log.getAction())
                        && jobToDelete.getId().equals(log.getTargetId()));
    }

    private Job createJob(Long employerId, String title, JobStatus status) {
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
        j.setDescription("Mô tả công việc chi tiết.");
        j.setRequirements("Yêu cầu kỹ thuật chi tiết.");
        j.setDeadline(TODAY.plusDays(30));
        j.setStatus(status);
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
