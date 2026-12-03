package com.jobweb;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.jobweb.modules.application.entity.Application;
import com.jobweb.modules.application.entity.ApplicationHistory;
import com.jobweb.modules.application.entity.ApplicationStatus;
import com.jobweb.modules.application.repository.ApplicationHistoryRepository;
import com.jobweb.modules.application.repository.ApplicationRepository;
import com.jobweb.modules.cv.dto.CvContent;
import com.jobweb.modules.cv.entity.Cv;
import com.jobweb.modules.cv.entity.CvType;
import com.jobweb.modules.cv.repository.CvRepository;
import com.jobweb.modules.job.entity.Job;
import com.jobweb.modules.job.entity.JobStatus;
import com.jobweb.modules.job.entity.SavedJob;
import com.jobweb.modules.job.repository.JobRepository;
import com.jobweb.modules.job.repository.SavedJobRepository;
import com.jobweb.modules.notification.entity.Notification;
import com.jobweb.modules.notification.repository.NotificationRepository;
import com.jobweb.modules.storage.LocalStorageService;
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
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.support.TransactionTemplate;

import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class SavedAndApplyIntegrationTest {

    private static final LocalDate TODAY = LocalDate.now(ZoneId.of("Asia/Ho_Chi_Minh"));
    private static final byte[] VALID_PDF_BYTES = "%PDF-1.4\n1 0 obj\n<<>>\nendobj\n%%EOF\n"
            .getBytes(StandardCharsets.US_ASCII);

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private SavedJobRepository savedJobRepository;

    @Autowired
    private ApplicationHistoryRepository applicationHistoryRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private CvRepository cvRepository;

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
    private LocalStorageService localStorageService;

    @Autowired
    private TransactionTemplate transactionTemplate;

    private User seekerA;
    private User seekerB;
    private User employerUser;
    private Job openJob;
    private Job expiredJob;
    private Job pendingJob;
    private Cv seekerAOnlineCv;

    @BeforeEach
    void setupData() {
        cleanAll();
        transactionTemplate.executeWithoutResult(status -> {
            seekerA = createUser("seeker_p6_a", "seeker_p6_a@demo.vn", "0900000601", Role.SEEKER);
            SeekerProfile spA = new SeekerProfile();
            spA.setUser(seekerA);
            spA.setFullName("Nguyễn Văn Ứng Viên A");
            spA.setAddress("Hà Nội");
            seekerProfileRepository.save(spA);

            seekerB = createUser("seeker_p6_b", "seeker_p6_b@demo.vn", "0900000602", Role.SEEKER);
            SeekerProfile spB = new SeekerProfile();
            spB.setUser(seekerB);
            spB.setFullName("Trần Thị Ứng Viên B");
            seekerProfileRepository.save(spB);

            employerUser = createUser("employer_p6", "employer_p6@demo.vn", "0900000603", Role.EMPLOYER);
            EmployerProfile ep = new EmployerProfile();
            ep.setUser(employerUser);
            ep.setCompanyName("Công ty Công nghệ Phase 6");
            ep.setTaxCode("0106666666");
            ep.setVerificationStatus(VerificationStatus.VERIFIED);
            employerProfileRepository.save(ep);

            openJob = createJob(employerUser.getId(), "Senior Java Spring Boot", JobStatus.APPROVED, TODAY.plusDays(20));
            expiredJob = createJob(employerUser.getId(), "Expired Frontend Dev", JobStatus.APPROVED, TODAY.minusDays(2));
            pendingJob = createJob(employerUser.getId(), "Pending DevOps Engineer", JobStatus.PENDING, TODAY.plusDays(15));

            Cv cv = new Cv();
            cv.setSeekerId(seekerA.getId());
            cv.setTitle("CV Java Backend Gốc");
            cv.setCvType(CvType.ONLINE);
            cv.setTemplateCode("t1");
            cv.setDefault(true);
            cv.setPublic(false);
            cv.setContentJson(new CvContent(
                    "Nguyễn Văn Ứng Viên A",
                    "Java Backend Engineer",
                    "seeker_p6_a@demo.vn",
                    "0900000601",
                    "Hà Nội",
                    "Mục tiêu ban đầu trước khi chỉnh sửa",
                    List.of(new CvContent.EducationItem("ĐH Bách Khoa", "CNTT", "2018-2022")),
                    List.of(new CvContent.ExperienceItem("Tech Corp", "Backend Dev", "2022-2026", "Java 21")),
                    List.of(new CvContent.SkillItem("Spring Boot", 90))
            ));
            seekerAOnlineCv = cvRepository.save(cv);
        });
    }

    @AfterEach
    void tearDown() {
        List<Cv> uploaded = cvRepository.findAll();
        for (Cv cv : uploaded) {
            if (cv.getFileUrl() != null) {
                localStorageService.deleteFile(cv.getFileUrl());
            }
        }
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
    void savedJobsSortedDescWithExpiredFlagAndRoleGuard() throws Exception {
        String seekerToken = jwtProvider.generateAccessToken(seekerA);
        String employerToken = jwtProvider.generateAccessToken(employerUser);

        // Employer cannot access seeker saved-jobs
        mockMvc.perform(get("/api/v1/seeker/saved-jobs")
                        .header("Authorization", "Bearer " + employerToken))
                .andExpect(status().isForbidden());

        // Seed an older saved expired job directly to guarantee deterministic saved_at order
        transactionTemplate.executeWithoutResult(status -> {
            SavedJob older = new SavedJob(seekerA.getId(), expiredJob.getId());
            older.setSavedAt(LocalDateTime.now().minusHours(2));
            savedJobRepository.save(older);
        });

        // Save openJob via API (more recent)
        mockMvc.perform(post("/api/v1/seeker/saved-jobs/" + openJob.getId())
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.jobId").value(openJob.getId()))
                .andExpect(jsonPath("$.data.expired").value(false))
                .andExpect(jsonPath("$.data.canApply").value(true));

        // List saved jobs: newest (openJob) first, older (expiredJob) second with expired=true & canApply=false
        mockMvc.perform(get("/api/v1/seeker/saved-jobs")
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.length()").value(2))
                .andExpect(jsonPath("$.data[0].jobId").value(openJob.getId()))
                .andExpect(jsonPath("$.data[0].expired").value(false))
                .andExpect(jsonPath("$.data[1].jobId").value(expiredJob.getId()))
                .andExpect(jsonPath("$.data[1].expired").value(true))
                .andExpect(jsonPath("$.data[1].canApply").value(false));

        // Job detail reflects saved=true for seekerA
        mockMvc.perform(get("/api/v1/jobs/" + openJob.getId())
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.saved").value(true));

        // Unsave openJob
        mockMvc.perform(delete("/api/v1/seeker/saved-jobs/" + openJob.getId())
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/v1/seeker/saved-jobs")
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.length()").value(1))
                .andExpect(jsonPath("$.data[0].jobId").value(expiredJob.getId()));
    }

    @Test
    void applyWithExistingCvFreezesSnapshotCreatesHistoryAndNotifiesEmployer() throws Exception {
        String seekerToken = jwtProvider.generateAccessToken(seekerA);

        MvcResult result = mockMvc.perform(post("/api/v1/applications")
                        .header("Authorization", "Bearer " + seekerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "jobId", openJob.getId(),
                                "cvId", seekerAOnlineCv.getId(),
                                "coverLetter", "Tôi rất mong muốn đồng hành cùng quý công ty."
                        ))))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.status").value("SUBMITTED"))
                .andExpect(jsonPath("$.data.cvSnapshot.title").value("CV Java Backend Gốc"))
                .andExpect(jsonPath("$.data.cvSnapshot.content.objective").value("Mục tiêu ban đầu trước khi chỉnh sửa"))
                .andReturn();

        Long appId = objectMapper.readTree(result.getResponse().getContentAsString())
                .path("data").path("id").asLong();

        // Verify initial application_histories record
        List<ApplicationHistory> histories = applicationHistoryRepository.findByApplicationIdOrderByCreatedAtAscIdAsc(appId);
        assertThat(histories).hasSize(1);
        assertThat(histories.get(0).getFromStatus()).isNull();
        assertThat(histories.get(0).getToStatus()).isEqualTo("SUBMITTED");
        assertThat(histories.get(0).getActorId()).isEqualTo(seekerA.getId());

        // Verify employer notification created
        List<Notification> employerNotifs = notificationRepository.findByUserIdOrderByCreatedAtDesc(employerUser.getId());
        assertThat(employerNotifs).isNotEmpty();
        assertThat(employerNotifs.get(0).getType()).isEqualTo("NEW_APPLICATION");
        assertThat(employerNotifs.get(0).getContent()).contains("Senior Java Spring Boot");

        // Now modify the original CV via PUT /api/v1/seeker/cvs/{id}
        mockMvc.perform(put("/api/v1/seeker/cvs/" + seekerAOnlineCv.getId())
                        .header("Authorization", "Bearer " + seekerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "title", "CV Đã Đổi Tên Sau Khi Nộp",
                                "templateCode", "t3",
                                "content", Map.of(
                                        "fullName", "Tên Mới Sau Khi Nộp",
                                        "email", "seeker_p6_a@demo.vn",
                                        "objective", "Mục tiêu hoàn toàn mới"
                                )
                        ))))
                .andExpect(status().isOk());

        // Verify cv_snapshot_json in DB remains completely frozen and independent!
        Application storedApp = applicationRepository.findById(appId).orElseThrow();
        assertThat(storedApp.getCvSnapshotJson().get("title")).isEqualTo("CV Java Backend Gốc");
        @SuppressWarnings("unchecked")
        Map<String, Object> snapshotContent = (Map<String, Object>) storedApp.getCvSnapshotJson().get("content");
        assertThat(snapshotContent.get("fullName")).isEqualTo("Nguyễn Văn Ứng Viên A");
        assertThat(snapshotContent.get("objective")).isEqualTo("Mục tiêu ban đầu trước khi chỉnh sửa");
    }

    @Test
    void duplicateApplyBlocked409AndExpiredOrPendingJobBlocked400() throws Exception {
        String seekerToken = jwtProvider.generateAccessToken(seekerA);

        // First apply succeeds
        mockMvc.perform(post("/api/v1/applications")
                        .header("Authorization", "Bearer " + seekerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "jobId", openJob.getId(),
                                "cvId", seekerAOnlineCv.getId()
                        ))))
                .andExpect(status().isCreated());

        // Duplicate apply returns 409 Conflict
        mockMvc.perform(post("/api/v1/applications")
                        .header("Authorization", "Bearer " + seekerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "jobId", openJob.getId(),
                                "cvId", seekerAOnlineCv.getId()
                        ))))
                .andExpect(status().isConflict());

        // Apply to expired job returns 400 Bad Request
        mockMvc.perform(post("/api/v1/applications")
                        .header("Authorization", "Bearer " + seekerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "jobId", expiredJob.getId(),
                                "cvId", seekerAOnlineCv.getId()
                        ))))
                .andExpect(status().isBadRequest());

        // Apply to PENDING job returns 400 Bad Request
        mockMvc.perform(post("/api/v1/applications")
                        .header("Authorization", "Bearer " + seekerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "jobId", pendingJob.getId(),
                                "cvId", seekerAOnlineCv.getId()
                        ))))
                .andExpect(status().isBadRequest());
    }

    @Test
    void applyAntiIdorOnCvAndDirectMultipartUploadWithMagicBytes() throws Exception {
        String seekerBToken = jwtProvider.generateAccessToken(seekerB);

        // Seeker B cannot use Seeker A's CV -> 403 Forbidden
        mockMvc.perform(post("/api/v1/applications")
                        .header("Authorization", "Bearer " + seekerBToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "jobId", openJob.getId(),
                                "cvId", seekerAOnlineCv.getId()
                        ))))
                .andExpect(status().isForbidden());

        // Seeker B uploads a spoofed .pdf file -> 400 Bad Request
        MockMultipartFile spoofed = new MockMultipartFile(
                "file", "fake.pdf", "application/pdf", "not a pdf".getBytes(StandardCharsets.UTF_8)
        );
        mockMvc.perform(multipart("/api/v1/applications")
                        .file(spoofed)
                        .param("jobId", String.valueOf(openJob.getId()))
                        .param("cvTitle", "Spoofed CV")
                        .header("Authorization", "Bearer " + seekerBToken))
                .andExpect(status().isBadRequest());

        // Seeker B uploads a valid PDF directly inside Apply flow -> 201 Created
        MockMultipartFile validPdf = new MockMultipartFile(
                "file", "tran_thi_b_cv.pdf", "application/pdf", VALID_PDF_BYTES
        );
        mockMvc.perform(multipart("/api/v1/applications")
                        .file(validPdf)
                        .param("jobId", String.valueOf(openJob.getId()))
                        .param("cvTitle", "CV PDF Ứng Tuyển Trực Tiếp")
                        .param("coverLetter", "Nộp kèm PDF mới")
                        .header("Authorization", "Bearer " + seekerBToken))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.status").value("SUBMITTED"))
                .andExpect(jsonPath("$.data.cvSnapshot.cvType").value("UPLOAD"))
                .andExpect(jsonPath("$.data.cvSnapshot.title").value("CV PDF Ứng Tuyển Trực Tiếp"))
                .andExpect(jsonPath("$.data.cvSnapshot.fileName").value("tran_thi_b_cv.pdf"));
    }

    private User createUser(String username, String email, String phone, Role role) {
        User u = new User();
        u.setUsername(username);
        u.setEmail(email);
        u.setPhone(phone);
        u.setPasswordHash("$2a$12$abcdefghijklmnopqrstuuABCDEFGHIJKLMNOPQRSTUVWXYZ01234");
        u.setRole(role);
        u.setStatus(UserStatus.ACTIVE);
        return userRepository.save(u);
    }

    private Job createJob(Long employerId, String title, JobStatus status, LocalDate deadline) {
        Job job = new Job();
        job.setEmployerId(employerId);
        job.setTitle(title);
        job.setLocation("Hà Nội");
        job.setWorkType("Toàn thời gian");
        job.setLevel("Trưởng nhóm (Senior)");
        job.setExperienceReq("3-5 năm");
        job.setQuantity(2);
        job.setSalaryMin(BigDecimal.valueOf(20_000_000));
        job.setSalaryMax(BigDecimal.valueOf(35_000_000));
        job.setDescription("Mô tả công việc cho " + title);
        job.setRequirements("Yêu cầu kỹ năng cho " + title);
        job.setBenefits("Bảo hiểm đầy đủ");
        job.setDeadline(deadline);
        job.setStatus(status);
        return jobRepository.save(job);
    }
}
