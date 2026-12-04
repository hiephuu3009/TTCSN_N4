package com.jobweb.modules.user.service;

import com.jobweb.common.AppException;
import com.jobweb.modules.notification.entity.Notification;
import com.jobweb.modules.notification.repository.NotificationRepository;
import com.jobweb.modules.storage.StorageService;
import com.jobweb.modules.user.dto.EmployerCompanyResponse;
import com.jobweb.modules.user.dto.SeekerProfileResponse;
import com.jobweb.modules.user.dto.UpdateEmployerCompanyRequest;
import com.jobweb.modules.user.dto.UpdateSeekerProfileRequest;
import com.jobweb.modules.user.entity.Category;
import com.jobweb.modules.user.entity.EmployerProfile;
import com.jobweb.modules.user.entity.Role;
import com.jobweb.modules.user.entity.SeekerProfile;
import com.jobweb.modules.user.entity.User;
import com.jobweb.modules.user.entity.VerificationStatus;
import com.jobweb.modules.user.repository.CategoryRepository;
import com.jobweb.modules.user.repository.EmployerProfileRepository;
import com.jobweb.modules.user.repository.SeekerProfileRepository;
import com.jobweb.modules.user.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class ProfileService {

    private final UserRepository userRepository;
    private final SeekerProfileRepository seekerProfileRepository;
    private final EmployerProfileRepository employerProfileRepository;
    private final CategoryRepository categoryRepository;
    private final NotificationRepository notificationRepository;
    private final StorageService storageService;

    public ProfileService(
            UserRepository userRepository,
            SeekerProfileRepository seekerProfileRepository,
            EmployerProfileRepository employerProfileRepository,
            CategoryRepository categoryRepository,
            NotificationRepository notificationRepository,
            StorageService storageService
    ) {
        this.userRepository = userRepository;
        this.seekerProfileRepository = seekerProfileRepository;
        this.employerProfileRepository = employerProfileRepository;
        this.categoryRepository = categoryRepository;
        this.notificationRepository = notificationRepository;
        this.storageService = storageService;
    }

    // ==================== SEEKER PROFILE ====================

    @Transactional(readOnly = true)
    public SeekerProfileResponse getSeekerProfile(Long userId) {
        User user = requireActiveUser(userId, Role.SEEKER);
        SeekerProfile profile = seekerProfileRepository.findById(userId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy hồ sơ ứng viên."));
        return toSeekerResponse(user, profile);
    }

    @Transactional
    public SeekerProfileResponse updateSeekerProfile(Long userId, UpdateSeekerProfileRequest request) {
        User user = requireActiveUser(userId, Role.SEEKER);
        SeekerProfile profile = seekerProfileRepository.findById(userId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy hồ sơ ứng viên."));

        String email = request.email().trim().toLowerCase();
        String phone = request.phone().trim();

        Map<String, String> conflicts = new LinkedHashMap<>();
        if (userRepository.existsByEmailIgnoreCaseAndIdNot(email, userId)) {
            conflicts.put("email", "Địa chỉ email đã được sử dụng bởi tài khoản khác.");
        }
        if (userRepository.existsByPhoneAndIdNot(phone, userId)) {
            conflicts.put("phone", "Số điện thoại đã được sử dụng bởi tài khoản khác.");
        }
        if (!conflicts.isEmpty()) {
            throw new AppException(HttpStatus.CONFLICT, conflicts.values().iterator().next(), conflicts);
        }

        user.setEmail(email);
        user.setPhone(phone);
        user.setDob(request.dob());
        user.setGender(trimToNull(request.gender()));
        userRepository.save(user);

        profile.setFullName(request.fullName().trim());
        profile.setDob(request.dob());
        profile.setGender(trimToNull(request.gender()));
        profile.setAddress(trimToNull(request.address()));
        profile.setEducationSummary(trimToNull(request.educationSummary()));
        profile.setExperienceSummary(trimToNull(request.experienceSummary()));
        seekerProfileRepository.save(profile);

        return toSeekerResponse(user, profile);
    }

    @Transactional
    public SeekerProfileResponse uploadSeekerAvatar(Long userId, MultipartFile file) {
        User user = requireActiveUser(userId, Role.SEEKER);
        SeekerProfile profile = seekerProfileRepository.findById(userId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy hồ sơ ứng viên."));

        String newAvatarUrl = storageService.storeImage(file, "avatars", profile.getAvatarUrl());
        profile.setAvatarUrl(newAvatarUrl);
        seekerProfileRepository.save(profile);

        return toSeekerResponse(user, profile);
    }

    // ==================== EMPLOYER COMPANY ====================

    @Transactional(readOnly = true)
    public EmployerCompanyResponse getEmployerCompany(Long userId) {
        User user = requireActiveUser(userId, Role.EMPLOYER);
        EmployerProfile profile = employerProfileRepository.findById(userId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy hồ sơ doanh nghiệp."));
        return toEmployerResponse(user, profile);
    }

    @Transactional
    public EmployerCompanyResponse updateEmployerCompany(Long userId, UpdateEmployerCompanyRequest request) {
        User user = requireActiveUser(userId, Role.EMPLOYER);
        EmployerProfile profile = employerProfileRepository.findById(userId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy hồ sơ doanh nghiệp."));

        String newTaxCode = request.taxCode().trim();
        if (employerProfileRepository.existsByTaxCodeAndUserIdNot(newTaxCode, userId)) {
            throw new AppException(
                    HttpStatus.CONFLICT,
                    "Mã số thuế đã được đăng ký bởi doanh nghiệp khác.",
                    Map.of("taxCode", "Mã số thuế đã được đăng ký bởi doanh nghiệp khác.")
            );
        }

        if (request.industryId() != null) {
            Category industry = categoryRepository.findById(request.industryId())
                    .filter(c -> "INDUSTRY".equalsIgnoreCase(c.getType()) && c.isActive())
                    .orElseThrow(() -> AppException.badRequest(
                            "Ngành nghề được chọn không hợp lệ.",
                            Map.of("industryId", "Ngành nghề không tồn tại hoặc đã bị vô hiệu hóa.")
                    ));
            profile.setIndustryId(industry.getId());
        } else {
            profile.setIndustryId(null);
        }

        String oldTaxCode = profile.getTaxCode();
        boolean taxCodeChanged = oldTaxCode != null && !oldTaxCode.equalsIgnoreCase(newTaxCode);

        profile.setCompanyName(request.companyName().trim());
        profile.setTaxCode(newTaxCode);
        profile.setRepresentative(trimToNull(request.representative()));
        profile.setCompanySize(trimToNull(request.companySize()));
        profile.setContactEmail(trimToNull(request.contactEmail()));
        profile.setContactPhone(trimToNull(request.contactPhone()));
        profile.setAddress(trimToNull(request.address()));
        profile.setWebsite(trimToNull(request.website()));
        profile.setDescription(trimToNull(request.description()));

        if (taxCodeChanged) {
            profile.setVerificationStatus(VerificationStatus.PENDING);
            notifyAdminsOfTaxCodeChange(profile, oldTaxCode, newTaxCode);
        }

        employerProfileRepository.save(profile);
        return toEmployerResponse(user, profile);
    }

    @Transactional
    public EmployerCompanyResponse uploadEmployerLogo(Long userId, MultipartFile file) {
        User user = requireActiveUser(userId, Role.EMPLOYER);
        EmployerProfile profile = employerProfileRepository.findById(userId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy hồ sơ doanh nghiệp."));

        String newLogoUrl = storageService.storeImage(file, "logos", profile.getLogoUrl());
        profile.setLogoUrl(newLogoUrl);
        employerProfileRepository.save(profile);

        return toEmployerResponse(user, profile);
    }

    // ==================== HELPERS ====================

    private User requireActiveUser(Long userId, Role expectedRole) {
        User user = userRepository.findByIdAndDeletedAtIsNull(userId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy tài khoản."));
        if (user.getRole() != expectedRole) {
            throw AppException.forbidden("Bạn không có quyền truy cập hồ sơ này.");
        }
        return user;
    }

    private void notifyAdminsOfTaxCodeChange(EmployerProfile profile, String oldTaxCode, String newTaxCode) {
        List<User> admins = userRepository.findByRoleAndDeletedAtIsNull(Role.ADMIN);
        for (User admin : admins) {
            Notification n = new Notification();
            n.setUserId(admin.getId());
            n.setType("EMPLOYER_REVERIFY");
            n.setTitle("Doanh nghiệp thay đổi Mã số thuế");
            n.setContent(
                    "Doanh nghiệp \"" + profile.getCompanyName() + "\" đã đổi Mã số thuế từ "
                            + oldTaxCode + " sang " + newTaxCode
                            + ". Trạng thái xác minh đã tự động đặt về Chờ duyệt (PENDING)."
            );
            n.setReferenceUrl("/admin/employers");
            notificationRepository.save(n);
        }
    }

    private SeekerProfileResponse toSeekerResponse(User user, SeekerProfile profile) {
        return new SeekerProfileResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getPhone(),
                profile.getFullName(),
                profile.getDob(),
                profile.getGender(),
                profile.getAddress(),
                profile.getAvatarUrl(),
                profile.getEducationSummary(),
                profile.getExperienceSummary()
        );
    }

    private EmployerCompanyResponse toEmployerResponse(User user, EmployerProfile profile) {
        List<Category> activeIndustries = categoryRepository.findByTypeAndActiveTrueOrderByNameAsc("INDUSTRY");
        String industryName = null;
        if (profile.getIndustryId() != null) {
            industryName = activeIndustries.stream()
                    .filter(c -> c.getId().equals(profile.getIndustryId()))
                    .map(Category::getName)
                    .findFirst()
                    .orElseGet(() -> categoryRepository.findById(profile.getIndustryId())
                            .map(Category::getName)
                            .orElse(null));
        }

        List<EmployerCompanyResponse.IndustryOption> options = activeIndustries.stream()
                .map(c -> new EmployerCompanyResponse.IndustryOption(c.getId(), c.getName()))
                .toList();

        return new EmployerCompanyResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getPhone(),
                profile.getCompanyName(),
                profile.getTaxCode(),
                profile.getRepresentative(),
                profile.getIndustryId(),
                industryName,
                profile.getCompanySize(),
                profile.getContactEmail(),
                profile.getContactPhone(),
                profile.getAddress(),
                profile.getWebsite(),
                profile.getLogoUrl(),
                profile.getDescription(),
                profile.getVerificationStatus().name(),
                options
        );
    }

    private String trimToNull(String value) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        return value.trim();
    }
}
