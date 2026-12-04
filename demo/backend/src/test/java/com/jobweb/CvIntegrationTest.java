package com.jobweb;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.jobweb.modules.application.entity.Application;
import com.jobweb.modules.application.entity.ApplicationStatus;
import com.jobweb.modules.application.repository.ApplicationRepository;
import com.jobweb.modules.cv.entity.Cv;
import com.jobweb.modules.cv.repository.CvRepository;
import com.jobweb.modules.job.entity.Job;
import com.jobweb.modules.job.entity.JobStatus;
import com.jobweb.modules.job.repository.JobRepository;
import com.jobweb.modules.notification.repository.NotificationRepository;
import com.jobweb.modules.storage.LocalStorageService;
import com.jobweb.modules.user.entity.Role;
import com.jobweb.modules.user.entity.SeekerProfile;
import com.jobweb.modules.user.entity.User;
import com.jobweb.modules.user.entity.UserStatus;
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
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.support.TransactionTemplate;

import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class CvIntegrationTest {

    private static final byte[] VALID_PDF_BYTES = "%PDF-1.4\n1 0 obj\n<<>>\nendobj\n%%EOF\n"
            .getBytes(StandardCharsets.US_ASCII);
    private static final byte[] VALID_DOCX_BYTES = new byte[]{
            0x50, 0x4B, 0x03, 0x04, 0x14, 0x00, 0x00, 0x00
    };
    private static final byte[] VALID_PNG_BYTES = new byte[]{
            (byte) 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A,
            0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52
    };

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private CvRepository cvRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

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
    private Job sampleJob;

    @BeforeEach
    void setupData() {
        transactionTemplate.executeWithoutResult(status -> {
            applicationRepository.deleteAllInBatch();
            cvRepository.deleteAllInBatch();
            jobRepository.deleteAllInBatch();
            notificationRepository.deleteAllInBatch();
            employerProfileRepository.deleteAllInBatch();
            seekerProfileRepository.deleteAllInBatch();
            userRepository.deleteAllInBatch();
            categoryRepository.deleteAllInBatch();

            seekerA = createUser("seeker_p5_a", "seeker_p5_a@demo.vn", "0900000501", Role.SEEKER);
            SeekerProfile spA = new SeekerProfile();
            spA.setUser(seekerA);
            spA.setFullName("Nguyễn Minh Anh");
            seekerProfileRepository.save(spA);

            seekerB = createUser("seeker_p5_b", "seeker_p5_b@demo.vn", "0900000502", Role.SEEKER);
            SeekerProfile spB = new SeekerProfile();
            spB.setUser(seekerB);
            spB.setFullName("Trần Gia Bảo");
            seekerProfileRepository.save(spB);

            employerUser = createUser("emp_p5", "emp_p5@demo.vn", "0900000503", Role.EMPLOYER);

            sampleJob = new Job();
            sampleJob.setEmployerId(employerUser.getId());
            sampleJob.setTitle("Java Backend Engineer");
            sampleJob.setLocation("Hà Nội");
            sampleJob.setWorkType("Toàn thời gian");
            sampleJob.setLevel("Chuyên viên (Middle)");
            sampleJob.setQuantity(2);
            sampleJob.setSalaryMin(BigDecimal.valueOf(25_000_000L));
            sampleJob.setSalaryMax(BigDecimal.valueOf(35_000_000L));
            sampleJob.setDescription("Phát triển dịch vụ backend.");
            sampleJob.setRequirements("Java 21, Spring Boot 3.");
            sampleJob.setDeadline(LocalDate.now().plusDays(30));
            sampleJob.setStatus(JobStatus.APPROVED);
            sampleJob = jobRepository.save(sampleJob);
        });
    }

    @AfterEach
    void cleanup() {
        transactionTemplate.executeWithoutResult(status -> {
            applicationRepository.deleteAllInBatch();
            cvRepository.deleteAllInBatch();
            jobRepository.deleteAllInBatch();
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

    private Map<String, Object> sampleOnlineCvPayload(String title, String templateCode, boolean isDefault, boolean isPublic) {
        return Map.of(
                "title", title,
                "templateCode", templateCode,
                "isDefault", isDefault,
                "isPublic", isPublic,
                "content", Map.of(
                        "fullName", "Nguyễn Minh Anh",
                        "headline", "Java Spring Boot Engineer",
                        "email", "seeker_p5_a@demo.vn",
                        "phone", "0900000501",
                        "address", "Cầu Giấy, Hà Nội",
                        "objective", "Xây dựng hệ thống backend ổn định và bảo mật.",
                        "education", List.of(Map.of(
                                "school", "Đại học Bách khoa Hà Nội",
                                "major", "Kỹ thuật Phần mềm",
                                "period", "2018 - 2022"
                        )),
                        "experience", List.of(Map.of(
                                "company", "TechCorp",
                                "role", "Java Developer",
                                "period", "2022 - 2026",
                                "summary", "Phát triển REST API chuẩn Production."
                        )),
                        "skills", List.of(
                                Map.of("name", "Java / Spring Boot", "level", 90),
                                Map.of("name", "MySQL / Flyway", "level", 80)
                        )
                )
        );
    }

    @Test
    void seekerShouldManageOnlineCvsWithSingleDefaultAndEnforceAntiIdor() throws Exception {
        String tokenA = jwtProvider.generateAccessToken(seekerA);
        String tokenB = jwtProvider.generateAccessToken(seekerB);
        String empToken = jwtProvider.generateAccessToken(employerUser);

        // 1. User A creates first online CV (default = true)
        MvcResult firstRes = mockMvc.perform(post("/api/v1/seeker/cvs")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(
                                sampleOnlineCvPayload("CV Java Backend", "t0", true, true))))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.cvType").value("ONLINE"))
                .andExpect(jsonPath("$.data.templateCode").value("t0"))
                .andExpect(jsonPath("$.data.isDefault").value(true))
                .andExpect(jsonPath("$.data.isPublic").value(true))
                .andExpect(jsonPath("$.data.content.skills[0].level").value(90))
                .andReturn();
        Long cv1Id = objectMapper.readTree(firstRes.getResponse().getContentAsString()).path("data").path("id").asLong();

        // 2. User A creates second online CV with isDefault = true -> first CV automatically loses default
        MvcResult secondRes = mockMvc.perform(post("/api/v1/seeker/cvs")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(
                                sampleOnlineCvPayload("CV Full-Stack", "t2", true, false))))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.isDefault").value(true))
                .andReturn();
        Long cv2Id = objectMapper.readTree(secondRes.getResponse().getContentAsString()).path("data").path("id").asLong();

        assertThat(cvRepository.findById(cv1Id).orElseThrow().isDefault()).isFalse();
        assertThat(cvRepository.findById(cv2Id).orElseThrow().isDefault()).isTrue();

        // 3. User A updates CV 1 template & title via PUT + toggles settings via PATCH
        mockMvc.perform(put("/api/v1/seeker/cvs/{id}", cv1Id)
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(
                                sampleOnlineCvPayload("CV Java Senior", "t3", false, true))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.title").value("CV Java Senior"))
                .andExpect(jsonPath("$.data.templateCode").value("t3"));

        mockMvc.perform(patch("/api/v1/seeker/cvs/{id}/settings", cv1Id)
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("isDefault", true, "isPublic", false))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.isDefault").value(true))
                .andExpect(jsonPath("$.data.isPublic").value(false));

        assertThat(cvRepository.findById(cv2Id).orElseThrow().isDefault()).isFalse();

        // 4. Anti-IDOR: User B CANNOT read, update, patch, or delete User A's CV (403 Forbidden)
        mockMvc.perform(get("/api/v1/seeker/cvs/{id}", cv1Id)
                        .header("Authorization", "Bearer " + tokenB))
                .andExpect(status().isForbidden());

        mockMvc.perform(put("/api/v1/seeker/cvs/{id}", cv1Id)
                        .header("Authorization", "Bearer " + tokenB)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(
                                sampleOnlineCvPayload("Hacked CV", "t1", false, false))))
                .andExpect(status().isForbidden());

        mockMvc.perform(patch("/api/v1/seeker/cvs/{id}/settings", cv1Id)
                        .header("Authorization", "Bearer " + tokenB)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("isPublic", true))))
                .andExpect(status().isForbidden());

        mockMvc.perform(delete("/api/v1/seeker/cvs/{id}", cv1Id)
                        .header("Authorization", "Bearer " + tokenB))
                .andExpect(status().isForbidden());

        // 5. Employer role CANNOT access Seeker CV endpoints (403)
        mockMvc.perform(get("/api/v1/seeker/cvs")
                        .header("Authorization", "Bearer " + empToken))
                .andExpect(status().isForbidden());
    }

    @Test
    void uploadSpoofedPdfShouldBeRejectedAndReplaceFileShouldCleanupOldDiskFile() throws Exception {
        String tokenA = jwtProvider.generateAccessToken(seekerA);

        // 1. Plain text disguised as .pdf -> MUST be rejected (400) by Magic Bytes
        MockMultipartFile fakePdf = new MockMultipartFile(
                "file",
                "fake-cv.pdf",
                "application/pdf",
                "This is NOT a real PDF file".getBytes(StandardCharsets.UTF_8)
        );
        mockMvc.perform(multipart("/api/v1/seeker/cvs/upload")
                        .file(fakePdf)
                        .param("title", "CV Giả mạo")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false));

        // 2. Valid PDF upload -> 201 Created and stored on disk
        MockMultipartFile validPdf = new MockMultipartFile(
                "file",
                "nguyen-minh-anh-cv.pdf",
                "application/pdf",
                VALID_PDF_BYTES
        );
        MvcResult uploadRes = mockMvc.perform(multipart("/api/v1/seeker/cvs/upload")
                        .file(validPdf)
                        .param("title", "CV PDF Chính thức")
                        .param("isPublic", "true")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.cvType").value("UPLOAD"))
                .andExpect(jsonPath("$.data.fileName").value("nguyen-minh-anh-cv.pdf"))
                .andExpect(jsonPath("$.data.fileUrl").isNotEmpty())
                .andReturn();

        Long cvId = objectMapper.readTree(uploadRes.getResponse().getContentAsString()).path("data").path("id").asLong();
        String firstUrl = objectMapper.readTree(uploadRes.getResponse().getContentAsString()).path("data").path("fileUrl").asText();
        Path firstPath = localStorageService.getUploadRoot().resolve(firstUrl.replaceFirst("^/uploads/", ""));
        assertThat(Files.exists(firstPath)).isTrue();

        // 3. Replace attached file with valid DOCX via PATCH /settings -> old PDF deleted from disk
        MockMultipartFile replacementDocx = new MockMultipartFile(
                "file",
                "nguyen-minh-anh-cv-v2.docx",
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                VALID_DOCX_BYTES
        );
        MvcResult replaceRes = mockMvc.perform(multipart(HttpMethod.PATCH, "/api/v1/seeker/cvs/{id}/settings", cvId)
                        .file(replacementDocx)
                        .param("title", "CV DOCX Cập nhật")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.title").value("CV DOCX Cập nhật"))
                .andExpect(jsonPath("$.data.fileName").value("nguyen-minh-anh-cv-v2.docx"))
                .andReturn();

        String secondUrl = objectMapper.readTree(replaceRes.getResponse().getContentAsString()).path("data").path("fileUrl").asText();
        Path secondPath = localStorageService.getUploadRoot().resolve(secondUrl.replaceFirst("^/uploads/", ""));
        assertThat(secondUrl).isNotEqualTo(firstUrl);
        assertThat(Files.exists(firstPath)).isFalse();
        assertThat(Files.exists(secondPath)).isTrue();

        Files.deleteIfExists(secondPath);
    }

    @Test
    void deleteCvShouldBeBlockedWhenAttachedToActiveApplicationAndAllowedOtherwise() throws Exception {
        String tokenA = jwtProvider.generateAccessToken(seekerA);

        MvcResult res = mockMvc.perform(post("/api/v1/seeker/cvs")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(
                                sampleOnlineCvPayload("CV Đang ứng tuyển", "t1", true, true))))
                .andExpect(status().isCreated())
                .andReturn();
        Long cvId = objectMapper.readTree(res.getResponse().getContentAsString()).path("data").path("id").asLong();

        // Attach CV to an active application (INTERVIEW)
        Application app = new Application();
        app.setJobId(sampleJob.getId());
        app.setSeekerId(seekerA.getId());
        app.setCvId(cvId);
        app.setCvSnapshotJson(Map.of("cvId", cvId, "title", "CV Đang ứng tuyển"));
        app.setStatus(ApplicationStatus.INTERVIEW);
        app = applicationRepository.save(app);

        // Attempt to delete CV -> MUST be blocked with 400 Bad Request
        mockMvc.perform(delete("/api/v1/seeker/cvs/{id}", cvId)
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false));

        assertThat(cvRepository.findByIdAndDeletedAtIsNull(cvId)).isPresent();

        // Once application is REJECTED (no longer active), soft delete succeeds
        app.setStatus(ApplicationStatus.REJECTED);
        applicationRepository.save(app);

        mockMvc.perform(delete("/api/v1/seeker/cvs/{id}", cvId)
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));

        Cv deletedCv = cvRepository.findById(cvId).orElseThrow();
        assertThat(deletedCv.getDeletedAt()).isNotNull();
        assertThat(deletedCv.isDefault()).isFalse();
        assertThat(deletedCv.isPublic()).isFalse();
    }

    @Test
    void cvAvatarUploadAndMetadataShouldValidateMagicBytesAndPreserveApplicationSnapshot() throws Exception {
        String tokenA = jwtProvider.generateAccessToken(seekerA);

        // 1. Giả mạo file .txt thành .png -> bị chặn 400 bởi Magic Bytes
        MockMultipartFile spoofedPng = new MockMultipartFile(
                "file",
                "fake-avatar.png",
                "image/png",
                "plain text content".getBytes(StandardCharsets.UTF_8)
        );
        mockMvc.perform(multipart("/api/v1/seeker/cvs/avatar")
                        .file(spoofedPng)
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isBadRequest());

        // 2. Upload ảnh PNG hợp lệ -> 201 Created, trả về /uploads/cv-avatars/...
        MockMultipartFile validPng1 = new MockMultipartFile(
                "file",
                "avatar1.png",
                "image/png",
                VALID_PNG_BYTES
        );
        MvcResult uploadRes1 = mockMvc.perform(multipart("/api/v1/seeker/cvs/avatar")
                        .file(validPng1)
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.avatarUrl").exists())
                .andReturn();
        String avatarUrl1 = objectMapper.readTree(uploadRes1.getResponse().getContentAsString())
                .path("data").path("avatarUrl").asText();
        assertThat(avatarUrl1).startsWith("/uploads/cv-avatars/");

        // 3. Chèn avatarUrl javascript:alert(1) -> bị chặn 400
        mockMvc.perform(post("/api/v1/seeker/cvs")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "title", "CV XSS Test",
                                "templateCode", "t1",
                                "content", Map.of(
                                        "fullName", "Nguyễn Minh Anh",
                                        "email", "seeker_p5_a@demo.vn",
                                        "avatarUrl", "javascript:alert(1)"
                                )
                        ))))
                .andExpect(status().isBadRequest());

        // 4. Tạo CV trực tuyến với avatarUrl1, gender = Nữ, dob = 1999-03-14
        MvcResult createRes = mockMvc.perform(post("/api/v1/seeker/cvs")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "title", "CV Có Ảnh Chân Dung",
                                "templateCode", "t2",
                                "isDefault", true,
                                "isPublic", true,
                                "content", Map.of(
                                        "fullName", "Nguyễn Minh Anh",
                                        "headline", "Java Developer",
                                        "email", "seeker_p5_a@demo.vn",
                                        "phone", "0900000501",
                                        "address", "Hà Nội",
                                        "avatarUrl", avatarUrl1,
                                        "gender", "Nữ",
                                        "dob", "1999-03-14"
                                )
                        ))))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.content.avatarUrl").value(avatarUrl1))
                .andExpect(jsonPath("$.data.content.gender").value("Nữ"))
                .andExpect(jsonPath("$.data.content.dob").value("1999-03-14"))
                .andReturn();
        Long cvId = objectMapper.readTree(createRes.getResponse().getContentAsString())
                .path("data").path("id").asLong();

        // 5. Nộp đơn ứng tuyển -> lưu snapshot có avatarUrl1
        MvcResult applyRes = mockMvc.perform(post("/api/v1/applications")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "jobId", sampleJob.getId(),
                                "cvId", cvId,
                                "coverLetter", "Tôi rất mong muốn ứng tuyển vị trí này."
                        ))))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.cvSnapshot.content.avatarUrl").value(avatarUrl1))
                .andExpect(jsonPath("$.data.cvSnapshot.content.gender").value("Nữ"))
                .andReturn();
        Long appId = objectMapper.readTree(applyRes.getResponse().getContentAsString())
                .path("data").path("id").asLong();

        // 6. Upload ảnh mới và sửa CV gốc -> ảnh cũ vẫn còn trên ổ đĩa và snapshot của đơn cũ không bị đổi
        MockMultipartFile validPng2 = new MockMultipartFile("file", "avatar2.png", "image/png", VALID_PNG_BYTES);
        String avatarUrl2 = objectMapper.readTree(
                        mockMvc.perform(multipart("/api/v1/seeker/cvs/avatar")
                                        .file(validPng2)
                                        .header("Authorization", "Bearer " + tokenA))
                                .andExpect(status().isCreated())
                                .andReturn()
                                .getResponse()
                                .getContentAsString())
                .path("data").path("avatarUrl").asText();

        mockMvc.perform(put("/api/v1/seeker/cvs/{id}", cvId)
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "title", "CV Có Ảnh Chân Dung V2",
                                "templateCode", "t3",
                                "content", Map.of(
                                        "fullName", "Nguyễn Minh Anh",
                                        "email", "seeker_p5_a@demo.vn",
                                        "avatarUrl", avatarUrl2,
                                        "gender", "Khác",
                                        "dob", "1999-03-14"
                                )
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.content.avatarUrl").value(avatarUrl2));

        // Kiểm tra snapshot cũ không đổi & file ảnh cũ vẫn tồn tại
        mockMvc.perform(get("/api/v1/seeker/applications/{id}", appId)
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.cvSnapshot.content.avatarUrl").value(avatarUrl1))
                .andExpect(jsonPath("$.data.cvSnapshot.content.gender").value("Nữ"));

        Path path1 = localStorageService.getUploadRoot().resolve(avatarUrl1.replaceFirst("^/uploads/", ""));
        Path path2 = localStorageService.getUploadRoot().resolve(avatarUrl2.replaceFirst("^/uploads/", ""));
        assertThat(Files.exists(path1)).isTrue();
        assertThat(Files.exists(path2)).isTrue();

        Files.deleteIfExists(path1);
        Files.deleteIfExists(path2);
    }
}
