package com.jobweb.modules.admin.service;

import com.jobweb.common.AppException;
import com.jobweb.modules.admin.dto.AdminDeleteUserResponse;
import com.jobweb.modules.admin.dto.AdminUpdateUserRequest;
import com.jobweb.modules.admin.dto.AdminUserResponse;
import com.jobweb.modules.admin.dto.LockUserRequest;
import com.jobweb.modules.admin.dto.VerifyEmployerRequest;
import com.jobweb.modules.application.repository.ApplicationRepository;
import com.jobweb.modules.cv.repository.CvRepository;
import com.jobweb.modules.job.repository.JobRepository;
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
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class AdminUserService {

    private final UserRepository userRepository;
    private final SeekerProfileRepository seekerProfileRepository;
    private final EmployerProfileRepository employerProfileRepository;
    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;
    private final CvRepository cvRepository;
    private final NotificationRepository notificationRepository;
    private final AuditLogService auditLogService;

    public AdminUserService(
            UserRepository userRepository,
            SeekerProfileRepository seekerProfileRepository,
            EmployerProfileRepository employerProfileRepository,
            JobRepository jobRepository,
            ApplicationRepository applicationRepository,
            CvRepository cvRepository,
            NotificationRepository notificationRepository,
            AuditLogService auditLogService
    ) {
        this.userRepository = userRepository;
        this.seekerProfileRepository = seekerProfileRepository;
        this.employerProfileRepository = employerProfileRepository;
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
        this.cvRepository = cvRepository;
        this.notificationRepository = notificationRepository;
        this.auditLogService = auditLogService;
    }

    @Transactional(readOnly = true)
    public List<AdminUserResponse> listUsers(
            String roleFilter,
            String statusFilter,
            String verificationFilter,
            String keyword
    ) {
        Role parsedRole = parseOptionalEnum(roleFilter, Role.class, "role", "Vai trò lọc không hợp lệ.");
        UserStatus parsedStatus = parseOptionalEnum(statusFilter, UserStatus.class, "status", "Trạng thái tài khoản không hợp lệ.");
        VerificationStatus parsedVerification = parseOptionalEnum(
                verificationFilter, VerificationStatus.class, "verificationStatus", "Trạng thái xác minh không hợp lệ."
        );
        String kw = StringUtils.hasText(keyword) ? keyword.trim().toLowerCase(Locale.ROOT) : null;

        List<User> users = parsedRole == null
                ? userRepository.findByDeletedAtIsNullOrderByCreatedAtDescIdDesc()
                : userRepository.findByRoleAndDeletedAtIsNullOrderByCreatedAtDescIdDesc(parsedRole);

        if (users.isEmpty()) {
            return List.of();
        }

        Set<Long> ids = users.stream().map(User::getId).collect(Collectors.toSet());
        Map<Long, SeekerProfile> seekers = seekerProfileRepository.findAllById(ids).stream()
                .collect(Collectors.toMap(SeekerProfile::getUserId, Function.identity()));
        Map<Long, EmployerProfile> employers = employerProfileRepository.findAllById(ids).stream()
                .collect(Collectors.toMap(EmployerProfile::getUserId, Function.identity()));

        return users.stream()
                .filter(u -> parsedStatus == null || u.getStatus() == parsedStatus)
                .filter(u -> {
                    if (parsedVerification == null) return true;
                    EmployerProfile ep = employers.get(u.getId());
                    return ep != null && ep.getVerificationStatus() == parsedVerification;
                })
                .map(u -> toResponse(u, seekers.get(u.getId()), employers.get(u.getId()), false))
                .filter(dto -> kw == null || matchesKeyword(dto, kw))
                .toList();
    }

    @Transactional(readOnly = true)
    public AdminUserResponse getUserDetail(Long userId) {
        User user = requireActiveUser(userId);
        SeekerProfile sp = seekerProfileRepository.findById(userId).orElse(null);
        EmployerProfile ep = employerProfileRepository.findById(userId).orElse(null);
        return toResponse(user, sp, ep, true);
    }

    @Transactional
    public AdminUserResponse updateUser(Long adminId, Long userId, AdminUpdateUserRequest request, String clientIp) {
        User user = requireActiveUser(userId);
        String email = request.email().trim().toLowerCase(Locale.ROOT);
        String phone = request.phone().trim();
        String normalizedGender = user.getRole() == Role.EMPLOYER ? null : normalizeGender(request.gender());

        if (userRepository.existsByEmailIgnoreCaseAndIdNot(email, userId)) {
            throw AppException.conflict("Email đã được sử dụng bởi tài khoản khác.");
        }
        if (userRepository.existsByPhoneAndIdNot(phone, userId)) {
            throw AppException.conflict("Số điện thoại đã được sử dụng bởi tài khoản khác.");
        }

        user.setEmail(email);
        user.setPhone(phone);
        user.setDob(user.getRole() == Role.EMPLOYER ? null : request.dob());
        user.setGender(normalizedGender);
        user = userRepository.save(user);

        SeekerProfile sp = null;
        EmployerProfile ep = null;
        if (user.getRole() == Role.SEEKER) {
            sp = seekerProfileRepository.findById(userId).orElse(null);
            if (sp != null) {
                if (StringUtils.hasText(request.fullName())) {
                    sp.setFullName(request.fullName().trim());
                }
                sp.setDob(request.dob());
                sp.setGender(normalizedGender);
                if (request.address() != null) {
                    sp.setAddress(request.address().trim());
                }
                sp = seekerProfileRepository.save(sp);
            }
        } else if (user.getRole() == Role.EMPLOYER) {
            ep = employerProfileRepository.findById(userId).orElse(null);
            if (ep != null) {
                if (StringUtils.hasText(request.companyName())) {
                    ep.setCompanyName(request.companyName().trim());
                }
                if (request.representative() != null) {
                    ep.setRepresentative(request.representative().trim());
                }
                if (request.address() != null) {
                    ep.setAddress(request.address().trim());
                }
                ep = employerProfileRepository.save(ep);
            }
        }

        auditLogService.record(
                adminId,
                "ADMIN_UPDATE_USER",
                "USER",
                userId,
                StringUtils.hasText(request.reason()) ? request.reason() : "Cập nhật thông tin tài khoản " + user.getUsername(),
                clientIp
        );

        return toResponse(user, sp, ep, true);
    }

    @Transactional
    public AdminDeleteUserResponse softDeleteUser(Long adminId, Long userId, String reason, String clientIp) {
        if (Objects.equals(adminId, userId)) {
            throw AppException.badRequest("Không thể tự xóa tài khoản Quản trị viên đang đăng nhập.");
        }
        User user = requireActiveUser(userId);

        long jobsCount = user.getRole() == Role.EMPLOYER
                ? jobRepository.countByEmployerIdAndDeletedAtIsNull(userId)
                : 0L;
        long appsCount = user.getRole() == Role.EMPLOYER
                ? applicationRepository.countByEmployerId(userId)
                : applicationRepository.countBySeekerId(userId);
        long cvsCount = user.getRole() == Role.SEEKER
                ? cvRepository.countBySeekerIdAndDeletedAtIsNull(userId)
                : 0L;

        user.setDeletedAt(LocalDateTime.now());
        user.setStatus(UserStatus.LOCKED);
        userRepository.save(user);

        String warning = buildDeleteWarning(user.getRole(), jobsCount, appsCount, cvsCount);
        auditLogService.record(
                adminId,
                "ADMIN_SOFT_DELETE_USER",
                "USER",
                userId,
                StringUtils.hasText(reason) ? reason : warning,
                clientIp
        );

        return new AdminDeleteUserResponse(
                user.getId(),
                user.getUsername(),
                user.getRole().name(),
                jobsCount,
                appsCount,
                cvsCount,
                warning
        );
    }

    @Transactional
    public AdminUserResponse toggleLockUser(Long adminId, Long userId, LockUserRequest request, String clientIp) {
        if (Objects.equals(adminId, userId)) {
            throw AppException.badRequest("Không thể tự khóa tài khoản Quản trị viên đang đăng nhập.");
        }
        User user = requireActiveUser(userId);
        boolean lock = Boolean.TRUE.equals(request.locked());

        user.setStatus(lock ? UserStatus.LOCKED : UserStatus.ACTIVE);
        if (!lock) {
            user.setFailedAttempts(0);
            user.setLockUntil(null);
        }
        user = userRepository.save(user);

        Notification notification = new Notification();
        notification.setUserId(userId);
        notification.setType(lock ? "ACCOUNT_LOCKED" : "ACCOUNT_UNLOCKED");
        notification.setTitle(lock ? "Tài khoản đã bị khóa" : "Tài khoản đã được mở khóa");
        notification.setContent(lock
                ? "Tài khoản của bạn đã bị khóa bởi Quản trị viên." +
                (StringUtils.hasText(request.reason()) ? " Lý do: " + request.reason().trim() : "")
                : "Tài khoản của bạn đã được mở khóa và có thể tiếp tục sử dụng bình thường.");
        notification.setReferenceUrl("/");
        notificationRepository.save(notification);

        auditLogService.record(
                adminId,
                lock ? "ADMIN_LOCK_USER" : "ADMIN_UNLOCK_USER",
                "USER",
                userId,
                StringUtils.hasText(request.reason()) ? request.reason() : (lock ? "Khóa tài khoản" : "Mở khóa tài khoản"),
                clientIp
        );

        SeekerProfile sp = seekerProfileRepository.findById(userId).orElse(null);
        EmployerProfile ep = employerProfileRepository.findById(userId).orElse(null);
        return toResponse(user, sp, ep, true);
    }

    @Transactional
    public AdminUserResponse verifyEmployer(Long adminId, Long userId, VerifyEmployerRequest request, String clientIp) {
        User user = requireActiveUser(userId);
        if (user.getRole() != Role.EMPLOYER) {
            throw AppException.badRequest("Chỉ có thể xác minh tài khoản thuộc vai trò Nhà tuyển dụng.");
        }

        EmployerProfile ep = employerProfileRepository.findById(userId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy hồ sơ doanh nghiệp của tài khoản này."));

        VerificationStatus target = parseOptionalEnum(
                request.verificationStatus(),
                VerificationStatus.class,
                "verificationStatus",
                "Trạng thái xác minh chỉ chấp nhận VERIFIED, REJECTED hoặc PENDING."
        );
        if (target == null) {
            throw AppException.badRequest("Vui lòng chọn trạng thái xác minh.", Map.of("verificationStatus", "Bắt buộc."));
        }
        if (target == VerificationStatus.REJECTED && !StringUtils.hasText(request.reason())) {
            throw AppException.badRequest(
                    "Vui lòng nhập lý do khi từ chối xác minh doanh nghiệp.",
                    Map.of("reason", "Bắt buộc nhập lý do khi từ chối xác minh.")
            );
        }

        ep.setVerificationStatus(target);
        ep = employerProfileRepository.save(ep);

        String notifTitle;
        String notifContent;
        String auditAction;
        switch (target) {
            case VERIFIED -> {
                notifTitle = "Doanh nghiệp đã được xác minh";
                notifContent = String.format("Hồ sơ doanh nghiệp \"%s\" đã được xác minh. Bạn đã có thể đăng tin tuyển dụng.", ep.getCompanyName());
                auditAction = "ADMIN_VERIFY_EMPLOYER";
            }
            case REJECTED -> {
                notifTitle = "Yêu cầu xác minh doanh nghiệp bị từ chối";
                notifContent = String.format("Hồ sơ doanh nghiệp \"%s\" chưa đạt yêu cầu xác minh. Lý do: %s", ep.getCompanyName(), request.reason().trim());
                auditAction = "ADMIN_REJECT_EMPLOYER";
            }
            default -> {
                notifTitle = "Trạng thái xác minh doanh nghiệp được đặt lại";
                notifContent = String.format("Hồ sơ doanh nghiệp \"%s\" đã chuyển về trạng thái Chờ xác minh.", ep.getCompanyName());
                auditAction = "ADMIN_RESET_EMPLOYER_VERIFICATION";
            }
        }

        Notification notification = new Notification();
        notification.setUserId(userId);
        notification.setType("EMPLOYER_VERIFICATION_" + target.name());
        notification.setTitle(notifTitle);
        notification.setContent(notifContent);
        notification.setReferenceUrl("/employer/company");
        notificationRepository.save(notification);

        auditLogService.record(
                adminId,
                auditAction,
                "EMPLOYER",
                userId,
                StringUtils.hasText(request.reason()) ? request.reason() : notifTitle,
                clientIp
        );

        return toResponse(user, null, ep, true);
    }

    // ==================== HELPERS ====================

    private User requireActiveUser(Long userId) {
        return userRepository.findByIdAndDeletedAtIsNull(userId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy tài khoản người dùng."));
    }

    private <E extends Enum<E>> E parseOptionalEnum(String raw, Class<E> enumType, String field, String errorMessage) {
        if (!StringUtils.hasText(raw)) {
            return null;
        }
        try {
            return Enum.valueOf(enumType, raw.trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException ex) {
            throw AppException.badRequest(errorMessage, Map.of(field, errorMessage));
        }
    }

    private String normalizeGender(String raw) {
        if (!StringUtils.hasText(raw)) {
            return null;
        }
        String trimmed = raw.trim();
        if ("nam".equalsIgnoreCase(trimmed) || "male".equalsIgnoreCase(trimmed)) {
            return "Nam";
        }
        if ("nữ".equalsIgnoreCase(trimmed) || "nu".equalsIgnoreCase(trimmed) || "female".equalsIgnoreCase(trimmed)) {
            return "Nữ";
        }
        if ("khác".equalsIgnoreCase(trimmed) || "khac".equalsIgnoreCase(trimmed) || "other".equalsIgnoreCase(trimmed)) {
            return "Khác";
        }
        throw AppException.badRequest(
                "Giới tính chỉ chấp nhận Nam, Nữ hoặc Khác.",
                Map.of("gender", "Giới tính chỉ chấp nhận Nam, Nữ hoặc Khác.")
        );
    }

    private AdminUserResponse toResponse(User user, SeekerProfile sp, EmployerProfile ep, boolean includeCounts) {
        long jobsCount = includeCounts && user.getRole() == Role.EMPLOYER
                ? jobRepository.countByEmployerIdAndDeletedAtIsNull(user.getId()) : 0L;
        long appsCount = includeCounts
                ? (user.getRole() == Role.EMPLOYER
                ? applicationRepository.countByEmployerId(user.getId())
                : applicationRepository.countBySeekerId(user.getId()))
                : 0L;
        long cvsCount = includeCounts && user.getRole() == Role.SEEKER
                ? cvRepository.countBySeekerIdAndDeletedAtIsNull(user.getId()) : 0L;

        LocalDate effectiveDob = user.getRole() == Role.EMPLOYER
                ? null
                : ((sp != null && sp.getDob() != null) ? sp.getDob() : user.getDob());
        String effectiveGender = user.getRole() == Role.EMPLOYER
                ? null
                : ((sp != null && StringUtils.hasText(sp.getGender())) ? sp.getGender() : user.getGender());

        return new AdminUserResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getPhone(),
                effectiveDob,
                effectiveGender,
                user.getRole().name(),
                user.getStatus().name(),
                sp != null ? sp.getFullName() : null,
                ep != null ? ep.getCompanyName() : null,
                ep != null ? ep.getTaxCode() : null,
                ep != null ? ep.getRepresentative() : null,
                ep != null ? ep.getVerificationStatus().name() : null,
                sp != null ? sp.getAddress() : (ep != null ? ep.getAddress() : null),
                jobsCount,
                appsCount,
                cvsCount,
                user.getCreatedAt()
        );
    }

    private boolean matchesKeyword(AdminUserResponse dto, String kw) {
        return contains(dto.username(), kw)
                || contains(dto.email(), kw)
                || contains(dto.phone(), kw)
                || contains(dto.fullName(), kw)
                || contains(dto.companyName(), kw)
                || contains(dto.taxCode(), kw);
    }

    private boolean contains(String value, String kw) {
        return value != null && value.toLowerCase(Locale.ROOT).contains(kw);
    }

    private String buildDeleteWarning(Role role, long jobs, long apps, long cvs) {
        if (role == Role.EMPLOYER && (jobs > 0 || apps > 0)) {
            return String.format(
                    "Đã chuyển tài khoản NTD vào Thùng rác (30 ngày). Cảnh báo: tài khoản này có %d tin tuyển dụng và %d hồ sơ ứng tuyển liên quan.",
                    jobs, apps
            );
        }
        if (role == Role.SEEKER && (cvs > 0 || apps > 0)) {
            return String.format(
                    "Đã chuyển tài khoản Ứng viên vào Thùng rác (30 ngày). Cảnh báo: tài khoản này có %d CV và %d hồ sơ ứng tuyển liên quan.",
                    cvs, apps
            );
        }
        return "Đã chuyển tài khoản vào Thùng rác (30 ngày).";
    }
}
