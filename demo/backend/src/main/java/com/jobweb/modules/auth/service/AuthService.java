package com.jobweb.modules.auth.service;

import com.jobweb.common.AppException;
import com.jobweb.modules.auth.dto.AuthResponse;
import com.jobweb.modules.auth.dto.AuthUserResponse;
import com.jobweb.modules.auth.dto.ChangePasswordRequest;
import com.jobweb.modules.auth.dto.LoginRequest;
import com.jobweb.modules.auth.dto.RegisterRequest;
import com.jobweb.modules.notification.entity.Notification;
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
import com.jobweb.security.JwtProvider;
import io.jsonwebtoken.Claims;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;

@Service
public class AuthService {

    public static final int MAX_FAILED_ATTEMPTS = 5;
    public static final int LOCK_DURATION_MINUTES = 15;

    private final UserRepository userRepository;
    private final SeekerProfileRepository seekerProfileRepository;
    private final EmployerProfileRepository employerProfileRepository;
    private final NotificationRepository notificationRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtProvider jwtProvider;

    public AuthService(
            UserRepository userRepository,
            SeekerProfileRepository seekerProfileRepository,
            EmployerProfileRepository employerProfileRepository,
            NotificationRepository notificationRepository,
            PasswordEncoder passwordEncoder,
            JwtProvider jwtProvider
    ) {
        this.userRepository = userRepository;
        this.seekerProfileRepository = seekerProfileRepository;
        this.employerProfileRepository = employerProfileRepository;
        this.notificationRepository = notificationRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtProvider = jwtProvider;
    }

    public record AuthResult(AuthResponse response, ResponseCookie refreshCookie) {
    }

    @Transactional
    public AuthResult register(RegisterRequest request) {
        Role role = parseRegistrationRole(request.role());
        String username = request.username().trim();
        String email = request.email().trim().toLowerCase();
        String phone = request.phone().trim();
        String fullName = StringUtils.hasText(request.fullName()) ? request.fullName().trim() : null;
        String companyName = StringUtils.hasText(request.companyName()) ? request.companyName().trim() : null;
        String taxCode = StringUtils.hasText(request.taxCode()) ? request.taxCode().trim() : null;

        Map<String, String> validationErrors = new LinkedHashMap<>();
        if (role == Role.SEEKER && !StringUtils.hasText(fullName)) {
            validationErrors.put("fullName", "Vui lòng nhập họ và tên.");
        }
        if (role == Role.EMPLOYER) {
            if (!StringUtils.hasText(companyName)) {
                if (StringUtils.hasText(fullName)) {
                    companyName = fullName;
                } else {
                    validationErrors.put("companyName", "Vui lòng nhập tên doanh nghiệp.");
                }
            }
            if (!StringUtils.hasText(taxCode)) {
                validationErrors.put("taxCode", "Vui lòng nhập mã số thuế doanh nghiệp.");
            } else if (!taxCode.matches("^[0-9A-Za-z-]{10,20}$")) {
                validationErrors.put("taxCode", "Mã số thuế phải từ 10 đến 20 ký tự.");
            }
        }
        if (!validationErrors.isEmpty()) {
            throw AppException.badRequest("Vui lòng kiểm tra lại thông tin đăng ký.", validationErrors);
        }

        Map<String, String> conflictErrors = new LinkedHashMap<>();
        if (userRepository.existsByUsernameIgnoreCase(username)) {
            conflictErrors.put("username", "Tên đăng nhập đã tồn tại.");
        }
        if (userRepository.existsByEmailIgnoreCase(email)) {
            conflictErrors.put("email", "Địa chỉ email đã được đăng ký.");
        }
        if (userRepository.existsByPhone(phone)) {
            conflictErrors.put("phone", "Số điện thoại đã được sử dụng.");
        }
        if (role == Role.EMPLOYER && employerProfileRepository.existsByTaxCode(taxCode)) {
            conflictErrors.put("taxCode", "Mã số thuế đã được đăng ký bởi doanh nghiệp khác.");
        }
        if (!conflictErrors.isEmpty()) {
            throw new AppException(
                    HttpStatus.CONFLICT,
                    conflictErrors.values().iterator().next(),
                    conflictErrors
            );
        }

        User user = new User();
        user.setUsername(username);
        user.setEmail(email);
        user.setPhone(phone);
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setRole(role);
        user.setStatus(UserStatus.ACTIVE);
        user.setFailedAttempts(0);
        user = userRepository.save(user);

        if (role == Role.SEEKER) {
            SeekerProfile profile = new SeekerProfile();
            profile.setUser(user);
            profile.setFullName(fullName);
            seekerProfileRepository.save(profile);
        } else {
            EmployerProfile profile = new EmployerProfile();
            profile.setUser(user);
            profile.setCompanyName(companyName);
            profile.setTaxCode(taxCode);
            profile.setRepresentative(fullName);
            profile.setContactEmail(email);
            profile.setContactPhone(phone);
            profile.setVerificationStatus(VerificationStatus.PENDING);
            employerProfileRepository.save(profile);
        }

        createWelcomeNotification(user);

        return issueSession(user, true);
    }

    @Transactional(noRollbackFor = AppException.class)
    public AuthResult login(LoginRequest request) {
        String identifier = request.identifier().trim();
        User user = userRepository.findActiveByIdentifier(identifier)
                .orElseThrow(() -> AppException.unauthorized("Thông tin đăng nhập không chính xác."));

        if (user.getStatus() == UserStatus.LOCKED) {
            throw AppException.locked("Tài khoản của bạn đã bị khóa bởi quản trị viên.");
        }

        LocalDateTime now = LocalDateTime.now();
        if (user.getLockUntil() != null) {
            if (user.getLockUntil().isAfter(now)) {
                long remainingMinutes = Math.max(1, Duration.between(now, user.getLockUntil()).toMinutes() + 1);
                throw AppException.locked(
                        "Tài khoản tạm thời bị khóa do nhập sai mật khẩu quá nhiều lần. Vui lòng thử lại sau "
                                + remainingMinutes + " phút."
                );
            }
            user.setFailedAttempts(0);
            user.setLockUntil(null);
        }

        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            int attempts = user.getFailedAttempts() + 1;
            user.setFailedAttempts(attempts);
            if (attempts >= MAX_FAILED_ATTEMPTS) {
                user.setLockUntil(now.plusMinutes(LOCK_DURATION_MINUTES));
                userRepository.save(user);
                throw AppException.locked(
                        "Bạn đã nhập sai mật khẩu 5 lần liên tiếp. Tài khoản bị tạm khóa trong 15 phút."
                );
            }
            userRepository.save(user);
            int remaining = MAX_FAILED_ATTEMPTS - attempts;
            throw AppException.unauthorized(
                    "Thông tin đăng nhập không chính xác. Còn " + remaining + " lần thử trước khi tạm khóa."
            );
        }

        if (user.getFailedAttempts() > 0 || user.getLockUntil() != null) {
            user.setFailedAttempts(0);
            user.setLockUntil(null);
            userRepository.save(user);
        }

        return issueSession(user, request.rememberMe());
    }

    @Transactional(readOnly = true)
    public AuthResult refresh(String refreshToken) {
        if (!StringUtils.hasText(refreshToken)) {
            throw AppException.unauthorized("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.");
        }

        Claims claims = jwtProvider.parseAndValidate(refreshToken, JwtProvider.TOKEN_TYPE_REFRESH);
        if (claims == null) {
            throw AppException.unauthorized("Refresh token không hợp lệ hoặc đã hết hạn.");
        }

        Long userId = jwtProvider.extractUserId(claims);
        User user = userRepository.findByIdAndDeletedAtIsNull(userId)
                .orElseThrow(() -> AppException.unauthorized("Tài khoản không tồn tại hoặc đã bị xóa."));

        if (user.getStatus() == UserStatus.LOCKED) {
            throw AppException.locked("Tài khoản của bạn đã bị khóa bởi quản trị viên.");
        }

        return issueSession(user, true);
    }

    public ResponseCookie buildClearRefreshCookie() {
        return ResponseCookie.from(jwtProvider.getRefreshCookieName(), "")
                .httpOnly(true)
                .secure(jwtProvider.isCookieSecure())
                .path("/api/v1/auth")
                .sameSite("Lax")
                .maxAge(0)
                .build();
    }

    @Transactional
    public void changePassword(Long userId, ChangePasswordRequest request) {
        User user = userRepository.findByIdAndDeletedAtIsNull(userId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy tài khoản."));

        if (!passwordEncoder.matches(request.currentPassword(), user.getPasswordHash())) {
            throw AppException.badRequest(
                    "Mật khẩu hiện tại không chính xác.",
                    Map.of("currentPassword", "Mật khẩu hiện tại không chính xác.")
            );
        }

        if (StringUtils.hasText(request.confirmPassword())
                && !request.newPassword().equals(request.confirmPassword())) {
            throw AppException.badRequest(
                    "Xác nhận mật khẩu mới không khớp.",
                    Map.of("confirmPassword", "Xác nhận mật khẩu mới không khớp.")
            );
        }

        if (passwordEncoder.matches(request.newPassword(), user.getPasswordHash())) {
            throw AppException.badRequest(
                    "Mật khẩu mới phải khác mật khẩu hiện tại.",
                    Map.of("newPassword", "Mật khẩu mới phải khác mật khẩu hiện tại.")
            );
        }

        user.setPasswordHash(passwordEncoder.encode(request.newPassword()));
        userRepository.save(user);
    }

    @Transactional(readOnly = true)
    public AuthUserResponse getCurrentUser(Long userId) {
        User user = userRepository.findByIdAndDeletedAtIsNull(userId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy tài khoản."));
        return toUserResponse(user);
    }

    private Role parseRegistrationRole(String rawRole) {
        try {
            Role parsed = Role.valueOf(rawRole.trim().toUpperCase());
            if (parsed == Role.ADMIN) {
                throw AppException.badRequest(
                        "Không thể tự đăng ký tài khoản Quản trị viên.",
                        Map.of("role", "Vai trò không hợp lệ.")
                );
            }
            return parsed;
        } catch (IllegalArgumentException ex) {
            throw AppException.badRequest(
                    "Vai trò tài khoản phải là SEEKER hoặc EMPLOYER.",
                    Map.of("role", "Vai trò không hợp lệ.")
            );
        }
    }

    private void createWelcomeNotification(User user) {
        Notification notification = new Notification();
        notification.setUserId(user.getId());
        notification.setType("SYSTEM_WELCOME");
        notification.setTitle("Chào mừng đến với JobWeb");
        if (user.getRole() == Role.EMPLOYER) {
            notification.setContent(
                    "Tài khoản Nhà tuyển dụng đã được khởi tạo ở trạng thái Chờ xác minh. "
                            + "Hãy hoàn thiện hồ sơ doanh nghiệp để Quản trị viên sớm duyệt."
            );
            notification.setReferenceUrl("/employer/company");
        } else {
            notification.setContent(
                    "Tài khoản Ứng viên của bạn đã sẵn sàng. Hãy cập nhật hồ sơ và tạo CV để ứng tuyển ngay."
            );
            notification.setReferenceUrl("/seeker/profile");
        }
        notificationRepository.save(notification);
    }

    private AuthResult issueSession(User user, boolean rememberMe) {
        String accessToken = jwtProvider.generateAccessToken(user);
        String refreshToken = jwtProvider.generateRefreshToken(user);

        ResponseCookie.ResponseCookieBuilder cookieBuilder = ResponseCookie
                .from(jwtProvider.getRefreshCookieName(), refreshToken)
                .httpOnly(true)
                .secure(jwtProvider.isCookieSecure())
                .path("/api/v1/auth")
                .sameSite("Lax");

        if (rememberMe) {
            cookieBuilder.maxAge(Duration.ofMillis(jwtProvider.getRefreshExpirationMs()));
        }

        AuthUserResponse userResponse = toUserResponse(user);
        AuthResponse authResponse = AuthResponse.of(accessToken, jwtProvider.getAccessExpirationMs(), userResponse);
        return new AuthResult(authResponse, cookieBuilder.build());
    }

    private AuthUserResponse toUserResponse(User user) {
        String fullName = null;
        String companyName = null;
        String verificationStatus = null;
        String avatarUrl = null;

        if (user.getRole() == Role.SEEKER) {
            SeekerProfile sp = seekerProfileRepository.findById(user.getId()).orElse(null);
            if (sp != null) {
                fullName = sp.getFullName();
                avatarUrl = sp.getAvatarUrl();
            } else {
                fullName = user.getUsername();
            }
        } else if (user.getRole() == Role.EMPLOYER) {
            EmployerProfile emp = employerProfileRepository.findById(user.getId()).orElse(null);
            if (emp != null) {
                companyName = emp.getCompanyName();
                fullName = StringUtils.hasText(emp.getRepresentative()) ? emp.getRepresentative() : emp.getCompanyName();
                verificationStatus = emp.getVerificationStatus().name();
                avatarUrl = emp.getLogoUrl();
            } else {
                fullName = user.getUsername();
            }
        } else {
            fullName = "Quản trị viên";
        }

        return new AuthUserResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getPhone(),
                user.getRole().name(),
                user.getStatus().name(),
                fullName,
                companyName,
                verificationStatus,
                avatarUrl
        );
    }
}
