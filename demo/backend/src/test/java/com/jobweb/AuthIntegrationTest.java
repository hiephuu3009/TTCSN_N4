package com.jobweb;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.jobweb.modules.notification.repository.NotificationRepository;
import com.jobweb.modules.user.entity.EmployerProfile;
import com.jobweb.modules.user.entity.Role;
import com.jobweb.modules.user.entity.SeekerProfile;
import com.jobweb.modules.user.entity.User;
import com.jobweb.modules.user.entity.UserStatus;
import com.jobweb.modules.user.entity.VerificationStatus;
import com.jobweb.modules.user.repository.EmployerProfileRepository;
import com.jobweb.modules.user.repository.SeekerProfileRepository;
import com.jobweb.modules.user.repository.UserRepository;
import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.support.TransactionTemplate;

import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class AuthIntegrationTest {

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
    private NotificationRepository notificationRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private TransactionTemplate transactionTemplate;

    @BeforeEach
    void cleanDb() {
        notificationRepository.deleteAll();
        employerProfileRepository.deleteAll();
        seekerProfileRepository.deleteAll();
        userRepository.deleteAll();
    }

    @Test
    void registerSeekerAndEmployerShouldCreateProfilesAndWelcomeNotifications() throws Exception {
        // 1. Register SEEKER
        Map<String, Object> seekerPayload = Map.of(
                "role", "SEEKER",
                "username", "seeker01",
                "email", "seeker01@demo.vn",
                "phone", "0911111111",
                "password", "123456",
                "fullName", "Nguyễn Văn A"
        );

        MvcResult seekerResult = mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(seekerPayload)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.accessToken").isNotEmpty())
                .andExpect(jsonPath("$.data.user.role").value("SEEKER"))
                .andExpect(jsonPath("$.data.user.fullName").value("Nguyễn Văn A"))
                .andExpect(header().exists("Set-Cookie"))
                .andReturn();

        Long seekerId = objectMapper.readTree(seekerResult.getResponse().getContentAsString())
                .path("data").path("user").path("id").asLong();
        assertThat(seekerProfileRepository.findById(seekerId)).isPresent();
        assertThat(notificationRepository.findByUserIdOrderByCreatedAtDesc(seekerId)).hasSize(1);

        // 2. Register EMPLOYER
        Map<String, Object> empPayload = Map.of(
                "role", "EMPLOYER",
                "username", "emp01",
                "email", "emp01@demo.vn",
                "phone", "0922222222",
                "password", "123456",
                "fullName", "Trần Quốc Bảo",
                "companyName", "Công ty TNHH Alpha",
                "taxCode", "0101234567"
        );

        MvcResult empResult = mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(empPayload)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.user.role").value("EMPLOYER"))
                .andExpect(jsonPath("$.data.user.companyName").value("Công ty TNHH Alpha"))
                .andExpect(jsonPath("$.data.user.verificationStatus").value("PENDING"))
                .andReturn();

        Long empId = objectMapper.readTree(empResult.getResponse().getContentAsString())
                .path("data").path("user").path("id").asLong();
        EmployerProfile empProfile = employerProfileRepository.findById(empId).orElseThrow();
        assertThat(empProfile.getVerificationStatus()).isEqualTo(VerificationStatus.PENDING);
        assertThat(notificationRepository.findByUserIdOrderByCreatedAtDesc(empId)).hasSize(1);
    }

    @Test
    void registerDuplicateEmailPhoneUsernameOrTaxCodeShouldReturn409() throws Exception {
        Map<String, Object> firstEmp = Map.of(
                "role", "EMPLOYER",
                "username", "dupuser",
                "email", "dup@demo.vn",
                "phone", "0933333333",
                "password", "123456",
                "companyName", "Công ty Đầu Tiên",
                "taxCode", "0109998888"
        );
        mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(firstEmp)))
                .andExpect(status().isCreated());

        // Duplicate username, email, phone, taxCode
        Map<String, Object> duplicateEmp = Map.of(
                "role", "EMPLOYER",
                "username", "dupuser",
                "email", "dup@demo.vn",
                "phone", "0933333333",
                "password", "123456",
                "companyName", "Công ty Thứ Hai",
                "taxCode", "0109998888"
        );
        mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(duplicateEmp)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.errors.username").isNotEmpty())
                .andExpect(jsonPath("$.errors.email").isNotEmpty())
                .andExpect(jsonPath("$.errors.phone").isNotEmpty())
                .andExpect(jsonPath("$.errors.taxCode").isNotEmpty());
    }

    @Test
    void loginShouldSucceedWithUsernameEmailAndPhoneAndSupportRefreshLogout() throws Exception {
        Map<String, Object> registerPayload = Map.of(
                "role", "SEEKER",
                "username", "loginuser",
                "email", "login@demo.vn",
                "phone", "0944444444",
                "password", "123456",
                "fullName", "Lê Minh Châu"
        );
        mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(registerPayload)))
                .andExpect(status().isCreated());

        // Login by username
        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "identifier", "loginuser",
                                "password", "123456",
                                "rememberMe", true
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.accessToken").isNotEmpty());

        // Login by email
        MvcResult emailLogin = mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "identifier", "login@demo.vn",
                                "password", "123456",
                                "rememberMe", true
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.user.email").value("login@demo.vn"))
                .andReturn();

        // Login by phone
        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "identifier", "0944444444",
                                "password", "123456",
                                "rememberMe", false
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.user.phone").value("0944444444"));

        // Refresh using HttpOnly cookie
        Cookie refreshCookie = emailLogin.getResponse().getCookie("jobweb_refresh_token");
        assertThat(refreshCookie).isNotNull();
        assertThat(refreshCookie.isHttpOnly()).isTrue();

        MvcResult refreshResult = mockMvc.perform(post("/api/v1/auth/refresh")
                        .cookie(refreshCookie))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.accessToken").isNotEmpty())
                .andReturn();

        String refreshedToken = objectMapper.readTree(refreshResult.getResponse().getContentAsString())
                .path("data").path("accessToken").asText();

        // Call /auth/me with Bearer token
        mockMvc.perform(get("/api/v1/auth/me")
                        .header("Authorization", "Bearer " + refreshedToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.username").value("loginuser"));

        // Logout clears cookie
        MvcResult logoutResult = mockMvc.perform(post("/api/v1/auth/logout"))
                .andExpect(status().isOk())
                .andReturn();
        Cookie cleared = logoutResult.getResponse().getCookie("jobweb_refresh_token");
        assertThat(cleared).isNotNull();
        assertThat(cleared.getMaxAge()).isZero();
    }

    @Test
    void fiveConsecutiveFailedLoginsShouldLockAccountWith423() throws Exception {
        User user = new User();
        user.setUsername("bruteforce");
        user.setEmail("bf@demo.vn");
        user.setPhone("0955555555");
        user.setPasswordHash(passwordEncoder.encode("correct123"));
        user.setRole(Role.SEEKER);
        user.setStatus(UserStatus.ACTIVE);
        userRepository.save(user);

        Map<String, Object> wrongLogin = Map.of(
                "identifier", "bf@demo.vn",
                "password", "wrongpass",
                "rememberMe", false
        );

        // Attempts 1..4 -> 401
        for (int i = 1; i <= 4; i++) {
            mockMvc.perform(post("/api/v1/auth/login")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(wrongLogin)))
                    .andExpect(status().isUnauthorized());
        }

        // Attempt 5 -> 423 Locked
        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(wrongLogin)))
                .andExpect(status().isLocked())
                .andExpect(jsonPath("$.success").value(false));

        // Even with correct password while locked -> 423 Locked
        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "identifier", "bf@demo.vn",
                                "password", "correct123",
                                "rememberMe", false
                        ))))
                .andExpect(status().isLocked());
    }

    @Test
    void adminLockedAccountShouldBeRejectedWith423() throws Exception {
        User lockedUser = new User();
        lockedUser.setUsername("lockedacc");
        lockedUser.setEmail("locked@demo.vn");
        lockedUser.setPhone("0966666666");
        lockedUser.setPasswordHash(passwordEncoder.encode("123456"));
        lockedUser.setRole(Role.SEEKER);
        lockedUser.setStatus(UserStatus.LOCKED);
        userRepository.save(lockedUser);

        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "identifier", "locked@demo.vn",
                                "password", "123456",
                                "rememberMe", false
                        ))))
                .andExpect(status().isLocked());
    }

    @Test
    void changePasswordShouldRejectWrongOldPasswordWith400AndAcceptValidPassword() throws Exception {
        Map<String, Object> registerPayload = Map.of(
                "role", "SEEKER",
                "username", "pwduser",
                "email", "pwd@demo.vn",
                "phone", "0977777777",
                "password", "oldpass123",
                "fullName", "Phạm Gia Huy"
        );
        MvcResult regResult = mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(registerPayload)))
                .andExpect(status().isCreated())
                .andReturn();

        JsonNode root = objectMapper.readTree(regResult.getResponse().getContentAsString());
        String token = root.path("data").path("accessToken").asText();

        // Unauthenticated call -> 401
        mockMvc.perform(put("/api/v1/auth/password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "currentPassword", "oldpass123",
                                "newPassword", "newpass456",
                                "confirmPassword", "newpass456"
                        ))))
                .andExpect(status().isUnauthorized());

        // Wrong current password -> 400
        mockMvc.perform(put("/api/v1/auth/password")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "currentPassword", "wrongold",
                                "newPassword", "newpass456",
                                "confirmPassword", "newpass456"
                        ))))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.currentPassword").isNotEmpty());

        // Valid password change -> 200
        mockMvc.perform(put("/api/v1/auth/password")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "currentPassword", "oldpass123",
                                "newPassword", "newpass456",
                                "confirmPassword", "newpass456"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));

        // Login with new password succeeds
        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "identifier", "pwd@demo.vn",
                                "password", "newpass456",
                                "rememberMe", false
                        ))))
                .andExpect(status().isOk());
    }

    @Test
    void authMeShouldReturnAvatarUrlForSeekerAndLogoUrlForEmployer() throws Exception {
        transactionTemplate.executeWithoutResult(status -> {
            User seeker = new User();
            seeker.setUsername("avatar_seeker");
            seeker.setEmail("avatar_seeker@demo.vn");
            seeker.setPhone("0988111222");
            seeker.setPasswordHash(passwordEncoder.encode("123456"));
            seeker.setRole(Role.SEEKER);
            seeker.setStatus(UserStatus.ACTIVE);
            seeker = userRepository.save(seeker);

            SeekerProfile sp = new SeekerProfile();
            sp.setUser(seeker);
            sp.setFullName("Nguyễn Avatar");
            sp.setAvatarUrl("/uploads/avatars/seeker-demo.png");
            seekerProfileRepository.save(sp);

            User emp = new User();
            emp.setUsername("avatar_emp");
            emp.setEmail("avatar_emp@demo.vn");
            emp.setPhone("0988111333");
            emp.setPasswordHash(passwordEncoder.encode("123456"));
            emp.setRole(Role.EMPLOYER);
            emp.setStatus(UserStatus.ACTIVE);
            emp = userRepository.save(emp);

            EmployerProfile ep = new EmployerProfile();
            ep.setUser(emp);
            ep.setCompanyName("Logo Corp");
            ep.setTaxCode("0108889991");
            ep.setLogoUrl("/uploads/logos/emp-logo.webp");
            ep.setVerificationStatus(VerificationStatus.VERIFIED);
            employerProfileRepository.save(ep);
        });

        MvcResult seekerLogin = mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "identifier", "avatar_seeker",
                                "password", "123456"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.user.avatarUrl").value("/uploads/avatars/seeker-demo.png"))
                .andReturn();

        String seekerToken = objectMapper.readTree(seekerLogin.getResponse().getContentAsString())
                .path("data").path("accessToken").asText();

        mockMvc.perform(get("/api/v1/auth/me")
                        .header("Authorization", "Bearer " + seekerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.avatarUrl").value("/uploads/avatars/seeker-demo.png"));

        MvcResult empLogin = mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "identifier", "avatar_emp",
                                "password", "123456"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.user.avatarUrl").value("/uploads/logos/emp-logo.webp"))
                .andReturn();

        String empToken = objectMapper.readTree(empLogin.getResponse().getContentAsString())
                .path("data").path("accessToken").asText();

        mockMvc.perform(get("/api/v1/auth/me")
                        .header("Authorization", "Bearer " + empToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.avatarUrl").value("/uploads/logos/emp-logo.webp"));
    }
}
