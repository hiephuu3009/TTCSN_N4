package com.jobweb;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.jobweb.modules.notification.entity.Notification;
import com.jobweb.modules.notification.repository.NotificationRepository;
import com.jobweb.modules.storage.LocalStorageService;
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
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.support.TransactionTemplate;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ProfileStorageIntegrationTest {

    // Minimal valid 1x1 PNG header + bytes
    private static final byte[] VALID_PNG_BYTES = new byte[]{
            (byte) 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A,
            0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52
    };

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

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
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtProvider jwtProvider;

    @Autowired
    private LocalStorageService localStorageService;

    @Autowired
    private TransactionTemplate transactionTemplate;

    private User adminUser;
    private User seekerUser;
    private User otherSeekerUser;
    private User employerUser;
    private User otherEmployerUser;
    private Category itIndustry;

    @BeforeEach
    void setupData() {
        transactionTemplate.executeWithoutResult(status -> {
            notificationRepository.deleteAllInBatch();
            employerProfileRepository.deleteAllInBatch();
            seekerProfileRepository.deleteAllInBatch();
            userRepository.deleteAllInBatch();
            categoryRepository.deleteAllInBatch();

            itIndustry = new Category();
            itIndustry.setType("INDUSTRY");
            itIndustry.setName("Công nghệ thông tin");
            itIndustry.setSlug("cong-nghe-thong-tin");
            itIndustry.setActive(true);
            itIndustry = categoryRepository.save(itIndustry);

            adminUser = createUser("admin_p3", "admin_p3@demo.vn", "0900000101", Role.ADMIN);

            seekerUser = createUser("seeker_p3", "seeker_p3@demo.vn", "0900000102", Role.SEEKER);
            SeekerProfile sp1 = new SeekerProfile();
            sp1.setUser(seekerUser);
            sp1.setFullName("Nguyễn Minh Anh");
            seekerProfileRepository.save(sp1);

            otherSeekerUser = createUser("seeker_p3_b", "seeker_p3_b@demo.vn", "0900000103", Role.SEEKER);
            SeekerProfile sp2 = new SeekerProfile();
            sp2.setUser(otherSeekerUser);
            sp2.setFullName("Trần Gia Bảo");
            seekerProfileRepository.save(sp2);

            employerUser = createUser("emp_p3", "emp_p3@demo.vn", "0900000104", Role.EMPLOYER);
            EmployerProfile ep1 = new EmployerProfile();
            ep1.setUser(employerUser);
            ep1.setCompanyName("TechCorp Vietnam");
            ep1.setTaxCode("0109876543");
            ep1.setVerificationStatus(VerificationStatus.VERIFIED);
            employerProfileRepository.save(ep1);

            otherEmployerUser = createUser("emp_p3_b", "emp_p3_b@demo.vn", "0900000105", Role.EMPLOYER);
            EmployerProfile ep2 = new EmployerProfile();
            ep2.setUser(otherEmployerUser);
            ep2.setCompanyName("OtherCorp JSC");
            ep2.setTaxCode("0101112222");
            ep2.setVerificationStatus(VerificationStatus.VERIFIED);
            employerProfileRepository.save(ep2);
        });
    }

    private User createUser(String username, String email, String phone, Role role) {
        User u = new User();
        u.setUsername(username);
        u.setEmail(email);
        u.setPhone(phone);
        u.setPasswordHash(passwordEncoder.encode("123456"));
        u.setRole(role);
        u.setStatus(UserStatus.ACTIVE);
        return userRepository.save(u);
    }

    @Test
    void seekerShouldUpdateProfileAndRejectDuplicateEmailOrPhone() throws Exception {
        String seekerToken = jwtProvider.generateAccessToken(seekerUser);

        // GET profile
        mockMvc.perform(get("/api/v1/seeker/profile")
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.fullName").value("Nguyễn Minh Anh"));

        // PUT valid update
        Map<String, Object> validUpdate = Map.of(
                "fullName", "Nguyễn Minh Anh (Updated)",
                "email", "seeker_p3_new@demo.vn",
                "phone", "0900000199",
                "dob", "1999-08-20",
                "gender", "Nữ",
                "address", "Cầu Giấy, Hà Nội",
                "educationSummary", "Đại học Bách khoa Hà Nội",
                "experienceSummary", "3 năm Java Spring Boot"
        );
        mockMvc.perform(put("/api/v1/seeker/profile")
                        .header("Authorization", "Bearer " + seekerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validUpdate)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.fullName").value("Nguyễn Minh Anh (Updated)"))
                .andExpect(jsonPath("$.data.email").value("seeker_p3_new@demo.vn"));

        // PUT duplicate email/phone belonging to otherSeekerUser -> 409
        Map<String, Object> conflictUpdate = Map.of(
                "fullName", "Nguyễn Minh Anh",
                "email", otherSeekerUser.getEmail(),
                "phone", otherSeekerUser.getPhone()
        );
        mockMvc.perform(put("/api/v1/seeker/profile")
                        .header("Authorization", "Bearer " + seekerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(conflictUpdate)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.errors.email").isNotEmpty())
                .andExpect(jsonPath("$.errors.phone").isNotEmpty());

        // Employer calling Seeker profile -> 403
        String empToken = jwtProvider.generateAccessToken(employerUser);
        mockMvc.perform(get("/api/v1/seeker/profile")
                        .header("Authorization", "Bearer " + empToken))
                .andExpect(status().isForbidden());
    }

    @Test
    void employerChangingTaxCodeShouldResetPendingAndNotifyAllAdmins() throws Exception {
        String empToken = jwtProvider.generateAccessToken(employerUser);

        // 1. Update without changing taxCode -> stays VERIFIED
        Map<String, Object> sameTaxPayload = Map.of(
                "companyName", "TechCorp Vietnam Updated",
                "taxCode", "0109876543",
                "representative", "Trần Quốc Bảo",
                "industryId", itIndustry.getId(),
                "companySize", "100-500 nhân sự"
        );
        mockMvc.perform(put("/api/v1/employer/company")
                        .header("Authorization", "Bearer " + empToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(sameTaxPayload)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.verificationStatus").value("VERIFIED"))
                .andExpect(jsonPath("$.data.industryName").value("Công nghệ thông tin"));

        // 2. Duplicate taxCode of otherEmployer -> 409
        Map<String, Object> dupTaxPayload = Map.of(
                "companyName", "TechCorp Vietnam",
                "taxCode", "0101112222"
        );
        mockMvc.perform(put("/api/v1/employer/company")
                        .header("Authorization", "Bearer " + empToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(dupTaxPayload)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.errors.taxCode").isNotEmpty());

        // 3. Change taxCode to a new unique value -> resets to PENDING + notifies Admin
        Map<String, Object> newTaxPayload = Map.of(
                "companyName", "TechCorp Vietnam",
                "taxCode", "0105556666",
                "representative", "Trần Quốc Bảo"
        );
        mockMvc.perform(put("/api/v1/employer/company")
                        .header("Authorization", "Bearer " + empToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(newTaxPayload)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.taxCode").value("0105556666"))
                .andExpect(jsonPath("$.data.verificationStatus").value("PENDING"));

        List<Notification> adminNotifs = notificationRepository.findByUserIdOrderByCreatedAtDesc(adminUser.getId());
        assertThat(adminNotifs).hasSize(1);
        assertThat(adminNotifs.get(0).getType()).isEqualTo("EMPLOYER_REVERIFY");
        assertThat(adminNotifs.get(0).getContent()).contains("0105556666");
    }

    @Test
    void uploadFakePngTextFileShouldBeRejectedByMagicBytesAndValidUploadShouldCleanupOldFile() throws Exception {
        String seekerToken = jwtProvider.generateAccessToken(seekerUser);

        // 1. Plain text file renamed to .png with image/png MIME -> MUST be blocked (400) by Magic Bytes
        MockMultipartFile fakePng = new MockMultipartFile(
                "file",
                "malicious.png",
                "image/png",
                "This is actually a plain text file disguised as PNG!".getBytes(StandardCharsets.UTF_8)
        );
        mockMvc.perform(multipart("/api/v1/seeker/profile/avatar")
                        .file(fakePng)
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false));

        // 2. Valid PNG upload -> 200 OK & file exists on disk
        MockMultipartFile firstPng = new MockMultipartFile(
                "file",
                "avatar1.png",
                "image/png",
                VALID_PNG_BYTES
        );
        MvcResult firstRes = mockMvc.perform(multipart("/api/v1/seeker/profile/avatar")
                        .file(firstPng)
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.avatarUrl").isNotEmpty())
                .andReturn();

        String firstUrl = objectMapper.readTree(firstRes.getResponse().getContentAsString())
                .path("data").path("avatarUrl").asText();
        Path firstDiskPath = localStorageService.getUploadRoot()
                .resolve(firstUrl.replaceFirst("^/uploads/", ""));
        assertThat(Files.exists(firstDiskPath)).isTrue();

        // 3. Second valid PNG upload -> replaces avatar and deletes old file from disk
        MockMultipartFile secondPng = new MockMultipartFile(
                "file",
                "avatar2.png",
                "image/png",
                VALID_PNG_BYTES
        );
        MvcResult secondRes = mockMvc.perform(multipart("/api/v1/seeker/profile/avatar")
                        .file(secondPng)
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isOk())
                .andReturn();

        String secondUrl = objectMapper.readTree(secondRes.getResponse().getContentAsString())
                .path("data").path("avatarUrl").asText();
        Path secondDiskPath = localStorageService.getUploadRoot()
                .resolve(secondUrl.replaceFirst("^/uploads/", ""));

        assertThat(secondUrl).isNotEqualTo(firstUrl);
        assertThat(Files.exists(firstDiskPath)).isFalse();
        assertThat(Files.exists(secondDiskPath)).isTrue();

        // Cleanup test file
        Files.deleteIfExists(secondDiskPath);
    }
}
