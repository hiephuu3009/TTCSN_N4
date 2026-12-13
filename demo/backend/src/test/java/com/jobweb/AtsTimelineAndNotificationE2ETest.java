package com.jobweb;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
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
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.support.TransactionTemplate;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class AtsTimelineAndNotificationE2ETest {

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

    private User employerA;
    private User employerB;
    private User seekerA;
    private User seekerB;
    private Category itIndustry;

    @BeforeEach
    void setupData() {
        cleanAll();
        transactionTemplate.executeWithoutResult(status -> {
            itIndustry = new Category();
            itIndustry.setType("INDUSTRY");
            itIndustry.setName("Công nghệ thông tin");
            itIndustry.setSlug("cntt-p8");
            itIndustry.setActive(true);
            itIndustry = categoryRepository.save(itIndustry);

            employerA = createUser("emp_p8_a", "emp_p8_a@demo.vn", "0900000801", Role.EMPLOYER);
            createEmployerProfile(employerA, "FPT Software Demo", "0108880001", VerificationStatus.VERIFIED);

            employerB = createUser("emp_p8_b", "emp_p8_b@demo.vn", "0900000802", Role.EMPLOYER);
            createEmployerProfile(employerB, "Viettel Solutions Demo", "0108880002", VerificationStatus.VERIFIED);

            seekerA = createUser("seeker_p8_a", "seeker_p8_a@demo.vn", "0900000803", Role.SEEKER);
            createSeekerProfile(seekerA, "Nguyễn Văn An", "Hà Nội");

            seekerB = createUser("seeker_p8_b", "seeker_p8_b@demo.vn", "0900000804", Role.SEEKER);
            createSeekerProfile(seekerB, "Trần Thị Bình", "TP. Hồ Chí Minh");
        });
    }

    @AfterEach
    void tearDown() {
        cleanAll();
    }

    @Test
    void fullEndToEndLifecycleAndImmutableCvSnapshot() throws Exception {
        String empToken = jwtProvider.generateAccessToken(employerA);
        String seekerToken = jwtProvider.generateAccessToken(seekerA);

        // 1. NTD đăng tin tuyển dụng (PENDING)
        Map<String, Object> jobPayload = buildJobPayload("Senior Java Spring Boot Engineer", true);
        MvcResult createJobRes = mockMvc.perform(post("/api/v1/employer/jobs")
                        .header("Authorization", "Bearer " + empToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(jobPayload)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.status").value("PENDING"))
                .andReturn();
        Long jobId = readId(createJobRes);

        // 2. Duyệt tin -> APPROVED
        transactionTemplate.executeWithoutResult(status -> {
            Job job = jobRepository.findById(jobId).orElseThrow();
            job.setStatus(JobStatus.APPROVED);
            jobRepository.save(job);
        });

        // 3. Ứng viên tạo CV trực tuyến
        Map<String, Object> cvPayload = buildCvPayload("CV Java Original", "Java Backend Developer", true);
        MvcResult createCvRes = mockMvc.perform(post("/api/v1/seeker/cvs")
                        .header("Authorization", "Bearer " + seekerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(cvPayload)))
                .andExpect(status().isCreated())
                .andReturn();
        Long cvId = readId(createCvRes);

        // 4. Ứng viên nộp hồ sơ ứng tuyển
        Map<String, Object> applyPayload = Map.of(
                "jobId", jobId,
                "cvId", cvId,
                "coverLetter", "Tôi có 4 năm kinh nghiệm Java & Spring Boot."
        );
        MvcResult applyRes = mockMvc.perform(post("/api/v1/applications")
                        .header("Authorization", "Bearer " + seekerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(applyPayload)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.status").value("SUBMITTED"))
                .andReturn();
        Long appId = readId(applyRes);

        // 5. Ứng viên chỉnh sửa CV gốc sau khi đã nộp -> Snapshot KHÔNG được thay đổi
        Map<String, Object> updatedCvPayload = buildCvPayload("CV Java Updated Later", "Principal Architect", true);
        mockMvc.perform(put("/api/v1/seeker/cvs/" + cvId)
                        .header("Authorization", "Bearer " + seekerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updatedCvPayload)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.title").value("CV Java Updated Later"));

        // 6. NTD xem danh sách hồ sơ -> xác minh CV snapshot vẫn giữ nguyên bản chụp cũ
        mockMvc.perform(get("/api/v1/employer/applications")
                        .param("jobId", String.valueOf(jobId))
                        .header("Authorization", "Bearer " + empToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data", hasSize(1)))
                .andExpect(jsonPath("$.data[0].cvSnapshot.title").value("CV Java Original"))
                .andExpect(jsonPath("$.data[0].cvSnapshot.content.headline").value("Java Backend Developer"));

        // 7. NTD chuyển trạng thái sang REVIEWING rồi INTERVIEW
        mockMvc.perform(patch("/api/v1/employer/applications/" + appId + "/status")
                        .header("Authorization", "Bearer " + empToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "status", "REVIEWING",
                                "employerFeedback", "Hồ sơ ấn tượng, đang chuyển team kỹ thuật đánh giá."
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.status").value("REVIEWING"));

        LocalDateTime interviewAt = LocalDateTime.now().plusDays(3).withHour(10).withMinute(0).withSecond(0).withNano(0);
        mockMvc.perform(patch("/api/v1/employer/applications/" + appId + "/status")
                        .header("Authorization", "Bearer " + empToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "status", "INTERVIEW",
                                "interviewTime", interviewAt.toString(),
                                "interviewLocation", "Tầng 8, Tòa nhà FPT Cầu Giấy / Google Meet",
                                "employerFeedback", "Vui lòng mang theo laptop để trao đổi kỹ thuật."
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.status").value("INTERVIEW"))
                .andExpect(jsonPath("$.data.interviewLocation").value("Tầng 8, Tòa nhà FPT Cầu Giấy / Google Meet"));

        // 8. Ứng viên lọc theo trạng thái INTERVIEW và xem chi tiết Timeline (3 bước: SUBMITTED -> REVIEWING -> INTERVIEW)
        mockMvc.perform(get("/api/v1/seeker/applications")
                        .param("status", "INTERVIEW")
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data", hasSize(1)))
                .andExpect(jsonPath("$.data[0].id").value(appId));

        mockMvc.perform(get("/api/v1/seeker/applications/" + appId)
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.status").value("INTERVIEW"))
                .andExpect(jsonPath("$.data.interviewLocation").value("Tầng 8, Tòa nhà FPT Cầu Giấy / Google Meet"))
                .andExpect(jsonPath("$.data.cvSnapshot.title").value("CV Java Original"))
                .andExpect(jsonPath("$.data.histories", hasSize(3)))
                .andExpect(jsonPath("$.data.histories[0].toStatus").value("SUBMITTED"))
                .andExpect(jsonPath("$.data.histories[1].toStatus").value("REVIEWING"))
                .andExpect(jsonPath("$.data.histories[2].toStatus").value("INTERVIEW"));

        // 9. Tin gốc bị soft-delete/đóng -> Ứng viên vẫn xem chi tiết an toàn không lỗi
        transactionTemplate.executeWithoutResult(status -> {
            Job job = jobRepository.findById(jobId).orElseThrow();
            job.setStatus(JobStatus.CLOSED);
            job.setDeletedAt(LocalDateTime.now());
            jobRepository.save(job);
        });

        mockMvc.perform(get("/api/v1/seeker/applications/" + appId)
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.jobDeleted").value(true))
                .andExpect(jsonPath("$.data.jobTitle").value("Senior Java Spring Boot Engineer"));

        // 10. Kiểm tra hộp thông báo & đánh dấu đã đọc tất cả
        mockMvc.perform(get("/api/v1/notifications")
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.unreadCount").value(2))
                .andExpect(jsonPath("$.data.items[0].type").value("APPLICATION_INTERVIEW"));

        mockMvc.perform(patch("/api/v1/notifications/read-all")
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.unreadCount").value(0));

        mockMvc.perform(get("/api/v1/notifications")
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.unreadCount").value(0));
    }

    @Test
    void validationAntiIdorAndWithdrawRules() throws Exception {
        String empAToken = jwtProvider.generateAccessToken(employerA);
        String empBToken = jwtProvider.generateAccessToken(employerB);
        String seekerAToken = jwtProvider.generateAccessToken(seekerA);
        String seekerBToken = jwtProvider.generateAccessToken(seekerB);

        // Tạo tin đã duyệt của Employer A và ứng tuyển từ Seeker A
        Long jobId = createApprovedJobForEmployer(employerA, "Backend NodeJS Developer");
        Long cvId = createOnlineCvViaApi(seekerAToken, "CV NodeJS", "NodeJS Dev", false);

        MvcResult applyRes = mockMvc.perform(post("/api/v1/applications")
                        .header("Authorization", "Bearer " + seekerAToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("jobId", jobId, "cvId", cvId))))
                .andExpect(status().isCreated())
                .andReturn();
        Long appId = readId(applyRes);

        // Anti-IDOR: Employer B không thể xem hoặc cập nhật hồ sơ thuộc tin của Employer A (403)
        mockMvc.perform(get("/api/v1/employer/applications")
                        .param("jobId", String.valueOf(jobId))
                        .header("Authorization", "Bearer " + empBToken))
                .andExpect(status().isForbidden());

        mockMvc.perform(patch("/api/v1/employer/applications/" + appId + "/status")
                        .header("Authorization", "Bearer " + empBToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("status", "REVIEWING"))))
                .andExpect(status().isForbidden());

        // Anti-IDOR: Seeker B không thể xem hoặc rút hồ sơ của Seeker A (403)
        mockMvc.perform(get("/api/v1/seeker/applications/" + appId)
                        .header("Authorization", "Bearer " + seekerBToken))
                .andExpect(status().isForbidden());

        mockMvc.perform(patch("/api/v1/seeker/applications/" + appId + "/withdraw")
                        .header("Authorization", "Bearer " + seekerBToken))
                .andExpect(status().isForbidden());

        // Validate: INTERVIEW thiếu interviewTime & interviewLocation -> 400
        mockMvc.perform(patch("/api/v1/employer/applications/" + appId + "/status")
                        .header("Authorization", "Bearer " + empAToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("status", "INTERVIEW"))))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.interviewTime").exists())
                .andExpect(jsonPath("$.errors.interviewLocation").exists());

        // Validate: REJECTED thiếu employerFeedback -> 400
        mockMvc.perform(patch("/api/v1/employer/applications/" + appId + "/status")
                        .header("Authorization", "Bearer " + empAToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("status", "REJECTED"))))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.employerFeedback").exists());

        // Seeker A rút hồ sơ khi đang SUBMITTED -> 200 WITHDRAWN
        mockMvc.perform(patch("/api/v1/seeker/applications/" + appId + "/withdraw")
                        .header("Authorization", "Bearer " + seekerAToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.status").value("WITHDRAWN"))
                .andExpect(jsonPath("$.data.histories", hasSize(2)));

        // NTD không thể cập nhật hồ sơ đã WITHDRAWN -> 400
        mockMvc.perform(patch("/api/v1/employer/applications/" + appId + "/status")
                        .header("Authorization", "Bearer " + empAToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("status", "REVIEWING"))))
                .andExpect(status().isBadRequest());

        // Seeker A nộp lại -> NTD chuyển REVIEWING -> Seeker A không được rút nữa (400)
        MvcResult reapplyRes = mockMvc.perform(post("/api/v1/applications")
                        .header("Authorization", "Bearer " + seekerAToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("jobId", jobId, "cvId", cvId))))
                .andExpect(status().isCreated())
                .andReturn();
        Long app2Id = readId(reapplyRes);

        mockMvc.perform(patch("/api/v1/employer/applications/" + app2Id + "/status")
                        .header("Authorization", "Bearer " + empAToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("status", "REVIEWING"))))
                .andExpect(status().isOk());

        mockMvc.perform(patch("/api/v1/seeker/applications/" + app2Id + "/withdraw")
                        .header("Authorization", "Bearer " + seekerAToken))
                .andExpect(status().isBadRequest());
    }

    @Test
    void talentPoolOnlyReturnsPublicCvsAndSupportsSearch() throws Exception {
        String empToken = jwtProvider.generateAccessToken(employerA);
        String seekerAToken = jwtProvider.generateAccessToken(seekerA);
        String seekerBToken = jwtProvider.generateAccessToken(seekerB);

        // Seeker A tạo 1 CV công khai (Java) và 1 CV riêng tư (Python)
        createOnlineCvViaApi(seekerAToken, "CV Senior Java", "Java Spring Boot", true);
        createOnlineCvViaApi(seekerAToken, "CV Private Python", "Python ML", false);

        // Seeker B tạo 1 CV công khai (React)
        createOnlineCvViaApi(seekerBToken, "CV Frontend React", "React TypeScript", true);

        // Chỉ trả 2 CV công khai, không lọt CV riêng tư
        mockMvc.perform(get("/api/v1/employer/talents")
                        .header("Authorization", "Bearer " + empToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data", hasSize(2)));

        // Tìm theo keyword "Spring" -> chỉ ra CV Java
        mockMvc.perform(get("/api/v1/employer/talents")
                        .param("keyword", "Spring")
                        .header("Authorization", "Bearer " + empToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data", hasSize(1)))
                .andExpect(jsonPath("$.data[0].title").value("CV Senior Java"));

        // Seeker gọi API Talent Pool của NTD -> 403
        mockMvc.perform(get("/api/v1/employer/talents")
                        .header("Authorization", "Bearer " + seekerAToken))
                .andExpect(status().isForbidden());

        // Kiểm tra DB thực sự chỉ có 2 public CV
        List<Cv> publicCvs = cvRepository.findPublicTalents();
        assertThat(publicCvs).hasSize(2);
        assertThat(publicCvs).allMatch(cv -> cv.isPublic() && cv.getCvType() == CvType.ONLINE);
    }

    @Test
    void hiredStatusShouldDecrementRemainingQuotaLockApplyAndDemoteInSearch() throws Exception {
        String empToken = jwtProvider.generateAccessToken(employerA);
        String seekerAToken = jwtProvider.generateAccessToken(seekerA);
        String seekerBToken = jwtProvider.generateAccessToken(seekerB);

        // Tạo tin A (cần 2 người — tạo trước) và tin B (cần 1 người — tạo sau nhưng sẽ tuyển đủ)
        Long openJobId = createApprovedJobForEmployer(employerA, "Open Java Slot Position");
        Long singleSlotJobId = createApprovedJobForEmployer(employerA, "Single Slot Java Architect");

        Job singleJob = jobRepository.findById(singleSlotJobId).orElseThrow();
        singleJob.setQuantity(1);
        jobRepository.save(singleJob);

        Long cvA = createOnlineCvViaApi(seekerAToken, "CV Seeker A", "Java", false);
        Long cvB = createOnlineCvViaApi(seekerBToken, "CV Seeker B", "Java", false);

        // Seeker A ứng tuyển vào tin cần 1 người
        MvcResult applyRes = mockMvc.perform(post("/api/v1/applications")
                        .header("Authorization", "Bearer " + seekerAToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("jobId", singleSlotJobId, "cvId", cvA))))
                .andExpect(status().isCreated())
                .andReturn();
        Long appAId = readId(applyRes);

        // NTD chuyển ứng viên A sang HIRED -> hiredCount=1, remainingQuantity=0, filled=true
        mockMvc.perform(patch("/api/v1/employer/applications/" + appAId + "/status")
                        .header("Authorization", "Bearer " + empToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "status", "HIRED",
                                "employerFeedback", "Chào mừng bạn gia nhập đội ngũ!"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.status").value("HIRED"));

        mockMvc.perform(get("/api/v1/jobs/" + singleSlotJobId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.quantity").value(1))
                .andExpect(jsonPath("$.data.hiredCount").value(1))
                .andExpect(jsonPath("$.data.remainingQuantity").value(0))
                .andExpect(jsonPath("$.data.filled").value(true));

        // Seeker B nộp vào tin đã đủ người -> bị khóa 400 Bad Request
        mockMvc.perform(post("/api/v1/applications")
                        .header("Authorization", "Bearer " + seekerBToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("jobId", singleSlotJobId, "cvId", cvB))))
                .andExpect(status().isBadRequest());

        // Tìm kiếm công khai -> tin còn chỗ (openJobId) được ưu tiên xếp TRÊN tin đã tuyển đủ (singleSlotJobId)
        mockMvc.perform(get("/api/v1/jobs").param("sort", "newest"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data[0].id").value(openJobId))
                .andExpect(jsonPath("$.data[0].filled").value(false))
                .andExpect(jsonPath("$.data[1].id").value(singleSlotJobId))
                .andExpect(jsonPath("$.data[1].filled").value(true));

        // Đã gửi thông báo APPLICATION_HIRED cho Seeker A và JOB_QUOTA_FILLED cho Employer A
        assertThat(notificationRepository.findAll())
                .anyMatch(n -> seekerA.getId().equals(n.getUserId()) && "APPLICATION_HIRED".equals(n.getType()));
        assertThat(notificationRepository.findAll())
                .anyMatch(n -> employerA.getId().equals(n.getUserId()) && "JOB_QUOTA_FILLED".equals(n.getType()));

        // NTD chuyển lại ứng viên A khỏi HIRED -> giải phóng 1 suất, Seeker B có thể ứng tuyển lại
        mockMvc.perform(patch("/api/v1/employer/applications/" + appAId + "/status")
                        .header("Authorization", "Bearer " + empToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("status", "REVIEWING"))))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/v1/jobs/" + singleSlotJobId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.hiredCount").value(0))
                .andExpect(jsonPath("$.data.remainingQuantity").value(1))
                .andExpect(jsonPath("$.data.filled").value(false));

        mockMvc.perform(post("/api/v1/applications")
                        .header("Authorization", "Bearer " + seekerBToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("jobId", singleSlotJobId, "cvId", cvB))))
                .andExpect(status().isCreated());
    }

    // ==================== TEST HELPERS ====================

    private Long createApprovedJobForEmployer(User employer, String title) throws Exception {
        String empToken = jwtProvider.generateAccessToken(employer);
        MvcResult res = mockMvc.perform(post("/api/v1/employer/jobs")
                        .header("Authorization", "Bearer " + empToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(buildJobPayload(title, true))))
                .andExpect(status().isCreated())
                .andReturn();
        Long jobId = readId(res);
        transactionTemplate.executeWithoutResult(status -> {
            Job job = jobRepository.findById(jobId).orElseThrow();
            job.setStatus(JobStatus.APPROVED);
            jobRepository.save(job);
        });
        return jobId;
    }

    private Long createOnlineCvViaApi(String seekerToken, String title, String headline, boolean isPublic) throws Exception {
        MvcResult res = mockMvc.perform(post("/api/v1/seeker/cvs")
                        .header("Authorization", "Bearer " + seekerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(buildCvPayload(title, headline, isPublic))))
                .andExpect(status().isCreated())
                .andReturn();
        return readId(res);
    }

    private Long readId(MvcResult result) throws Exception {
        JsonNode root = objectMapper.readTree(result.getResponse().getContentAsString());
        return root.path("data").path("id").asLong();
    }

    private Map<String, Object> buildJobPayload(String title, boolean submitForReview) {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("title", title);
        body.put("industryId", itIndustry.getId());
        body.put("location", "Hà Nội");
        body.put("workType", "Toàn thời gian");
        body.put("level", "Senior");
        body.put("experienceReq", "3-5 năm");
        body.put("quantity", 2);
        body.put("salaryMin", 25000000);
        body.put("salaryMax", 40000000);
        body.put("description", "Phát triển hệ thống tuyển dụng quy mô lớn bằng Spring Boot và MySQL.");
        body.put("requirements", "Thành thạo Java 21, Spring Boot 3, JPA và REST API.");
        body.put("benefits", "Thưởng tháng 13, bảo hiểm sức khỏe cao cấp.");
        body.put("deadline", TODAY.plusDays(30).toString());
        body.put("submitForReview", submitForReview);
        return body;
    }

    private Map<String, Object> buildCvPayload(String title, String headline, boolean isPublic) {
        Map<String, Object> content = new LinkedHashMap<>();
        content.put("fullName", "Nguyễn Văn An");
        content.put("headline", headline);
        content.put("email", "seeker_p8_a@demo.vn");
        content.put("phone", "0900000803");
        content.put("address", "Hà Nội");
        content.put("objective", "Phát triển sự nghiệp trong lĩnh vực phần mềm.");
        content.put("education", List.of(Map.of("school", "ĐH Bách Khoa Hà Nội", "major", "CNTT", "period", "2018-2022")));
        content.put("experience", List.of(Map.of("company", "TechCorp", "role", headline, "period", "2022-2026", "summary", "Xây dựng API.")));
        content.put("skills", List.of(Map.of("name", headline, "level", 90)));

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("title", title);
        body.put("templateCode", "t1");
        body.put("content", content);
        body.put("isDefault", true);
        body.put("isPublic", isPublic);
        return body;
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

    private void createEmployerProfile(User user, String companyName, String taxCode, VerificationStatus status) {
        EmployerProfile ep = new EmployerProfile();
        ep.setUser(user);
        ep.setCompanyName(companyName);
        ep.setTaxCode(taxCode);
        ep.setRepresentative("Nguyễn Giám Đốc");
        ep.setIndustryId(itIndustry.getId());
        ep.setVerificationStatus(status);
        employerProfileRepository.save(ep);
    }

    private void createSeekerProfile(User user, String fullName, String address) {
        SeekerProfile sp = new SeekerProfile();
        sp.setUser(user);
        sp.setFullName(fullName);
        sp.setAddress(address);
        seekerProfileRepository.save(sp);
    }

    private void cleanAll() {
        transactionTemplate.executeWithoutResult(status -> {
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
