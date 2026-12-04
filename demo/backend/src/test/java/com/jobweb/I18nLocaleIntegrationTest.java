package com.jobweb;

import com.jobweb.modules.user.entity.Role;
import com.jobweb.modules.user.entity.User;
import com.jobweb.modules.user.entity.UserStatus;
import com.jobweb.modules.user.repository.UserRepository;
import com.jobweb.security.JwtProvider;
import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.nio.charset.StandardCharsets;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class I18nLocaleIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtProvider jwtProvider;

    private String adminToken;

    @BeforeEach
    void setup() {
        userRepository.deleteAllInBatch();
        User admin = new User();
        admin.setUsername("admin_p12");
        admin.setEmail("admin_p12@demo.vn");
        admin.setPhone("0912000001");
        admin.setPasswordHash("$2a$12$RXHhqbJ0vHRNk3.8LUy3oe/SBvqZP4mZeutUQ2AbbUSuPDf8CnCSK");
        admin.setRole(Role.ADMIN);
        admin.setStatus(UserStatus.ACTIVE);
        admin = userRepository.save(admin);
        adminToken = jwtProvider.generateAccessToken(admin);
    }

    @AfterEach
    void tearDown() {
        userRepository.deleteAllInBatch();
    }

    @Test
    void statsAndCsvShouldDefaultToVietnameseWhenNoLocaleHeaderProvided() throws Exception {
        mockMvc.perform(get("/api/v1/admin/stats")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.jobStatusBreakdown[0].label").value("Đang tuyển"));

        MvcResult csvResult = mockMvc.perform(get("/api/v1/admin/stats/export")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andReturn();

        byte[] bytes = csvResult.getResponse().getContentAsByteArray();
        assertThat(bytes.length).isGreaterThan(3);
        assertThat(bytes[0]).isEqualTo((byte) 0xEF);
        assertThat(bytes[1]).isEqualTo((byte) 0xBB);
        assertThat(bytes[2]).isEqualTo((byte) 0xBF);
        String body = new String(bytes, 3, bytes.length - 3, StandardCharsets.UTF_8);
        assertThat(body).contains("BÁO CÁO THỐNG KÊ HỆ THỐNG JOBWEB");
        assertThat(body).contains("Tổng tài khoản mới");
    }

    @Test
    void statsAndCsvShouldSwitchToEnglishViaAcceptLanguageHeaderAndCookie() throws Exception {
        mockMvc.perform(get("/api/v1/admin/stats")
                        .header("Authorization", "Bearer " + adminToken)
                        .header("Accept-Language", "en-US,en;q=0.9"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.jobStatusBreakdown[0].label").value("Open / Approved"));

        MvcResult csvHeaderResult = mockMvc.perform(get("/api/v1/admin/stats/export")
                        .header("Authorization", "Bearer " + adminToken)
                        .header("Accept-Language", "en"))
                .andExpect(status().isOk())
                .andReturn();

        byte[] enBytes = csvHeaderResult.getResponse().getContentAsByteArray();
        assertThat(enBytes[0]).isEqualTo((byte) 0xEF);
        String enBody = new String(enBytes, 3, enBytes.length - 3, StandardCharsets.UTF_8);
        assertThat(enBody).contains("JOBWEB SYSTEM ANALYTICS REPORT");
        assertThat(enBody).contains("Total New Accounts");

        // Cookie fallback (jobweb_lang=en) when Accept-Language header is omitted
        mockMvc.perform(get("/api/v1/admin/stats")
                        .header("Authorization", "Bearer " + adminToken)
                        .cookie(new Cookie("jobweb_lang", "en")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.jobStatusBreakdown[0].label").value("Open / Approved"));
    }
}
