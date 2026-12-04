package com.jobweb.modules.cv.service;

import com.jobweb.common.AppException;
import com.jobweb.modules.application.entity.ApplicationStatus;
import com.jobweb.modules.application.repository.ApplicationRepository;
import com.jobweb.modules.cv.dto.CvContent;
import com.jobweb.modules.cv.dto.CvResponse;
import com.jobweb.modules.cv.dto.SaveOnlineCvRequest;
import com.jobweb.modules.cv.dto.UpdateCvSettingsRequest;
import com.jobweb.modules.cv.entity.Cv;
import com.jobweb.modules.cv.entity.CvType;
import com.jobweb.modules.cv.repository.CvRepository;
import com.jobweb.modules.storage.StorageService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Objects;

@Service
public class CvService {

    private static final String CV_SUB_DIR = "cvs";
    private static final String CV_AVATAR_SUB_DIR = "cv-avatars";
    private static final int MAX_TITLE_LENGTH = 180;

    private final CvRepository cvRepository;
    private final ApplicationRepository applicationRepository;
    private final StorageService storageService;

    public CvService(
            CvRepository cvRepository,
            ApplicationRepository applicationRepository,
            StorageService storageService
    ) {
        this.cvRepository = cvRepository;
        this.applicationRepository = applicationRepository;
        this.storageService = storageService;
    }

    @Transactional(readOnly = true)
    public List<CvResponse> listMyCvs(Long seekerId) {
        return cvRepository.findBySeekerIdAndDeletedAtIsNullOrderByIsDefaultDescUpdatedAtDescIdDesc(seekerId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public CvResponse getMyCv(Long seekerId, Long cvId) {
        Cv cv = requireOwnedCv(seekerId, cvId);
        return toResponse(cv);
    }

    @Transactional
    public CvResponse createOnlineCv(Long seekerId, SaveOnlineCvRequest request) {
        boolean firstCv = cvRepository.countBySeekerIdAndDeletedAtIsNull(seekerId) == 0;
        boolean makeDefault = request.isDefault() != null ? request.isDefault() : firstCv;
        if (makeDefault) {
            cvRepository.clearDefaultForSeeker(seekerId);
        }

        Cv cv = new Cv();
        cv.setSeekerId(seekerId);
        cv.setTitle(request.title().trim());
        cv.setCvType(CvType.ONLINE);
        cv.setTemplateCode(request.templateCode());
        cv.setContentJson(normalizeContent(request.content()));
        cv.setDefault(makeDefault);
        cv.setPublic(Boolean.TRUE.equals(request.isPublic()));

        Cv saved = cvRepository.save(cv);
        return toResponse(saved);
    }

    @Transactional
    public CvResponse updateOnlineCv(Long seekerId, Long cvId, SaveOnlineCvRequest request) {
        Cv cv = requireOwnedCv(seekerId, cvId);
        if (cv.getCvType() != CvType.ONLINE) {
            throw AppException.badRequest("Chỉ có thể chỉnh sửa nội dung cho CV trực tuyến.");
        }

        if (Boolean.TRUE.equals(request.isDefault())) {
            cvRepository.clearDefaultForSeekerExcept(seekerId, cv.getId());
            cv.setDefault(true);
        } else if (Boolean.FALSE.equals(request.isDefault())) {
            cv.setDefault(false);
        }

        if (request.isPublic() != null) {
            cv.setPublic(request.isPublic());
        }

        cv.setTitle(request.title().trim());
        cv.setTemplateCode(request.templateCode());
        cv.setContentJson(normalizeContent(request.content()));

        Cv saved = cvRepository.save(cv);
        return toResponse(saved);
    }

    public Map<String, String> uploadCvAvatar(Long seekerId, MultipartFile file) {
        // Không xóa ảnh cũ ngay khi tải ảnh mới để bảo vệ cv_snapshot_json của các đơn đã nộp trước đó
        String avatarUrl = storageService.storeImage(file, CV_AVATAR_SUB_DIR, null);
        return Map.of("avatarUrl", avatarUrl);
    }

    @Transactional
    public CvResponse uploadCv(
            Long seekerId,
            String rawTitle,
            MultipartFile file,
            Boolean isDefault,
            Boolean isPublic
    ) {
        String title = validateTitle(rawTitle);
        String storedUrl = storageService.storeCvDocument(file, CV_SUB_DIR, null);

        boolean firstCv = cvRepository.countBySeekerIdAndDeletedAtIsNull(seekerId) == 0;
        boolean makeDefault = isDefault != null ? isDefault : firstCv;
        if (makeDefault) {
            cvRepository.clearDefaultForSeeker(seekerId);
        }

        Cv cv = new Cv();
        cv.setSeekerId(seekerId);
        cv.setTitle(title);
        cv.setCvType(CvType.UPLOAD);
        cv.setTemplateCode("t0");
        cv.setFileUrl(storedUrl);
        cv.setFileName(sanitizeOriginalFilename(file.getOriginalFilename()));
        cv.setDefault(makeDefault);
        cv.setPublic(Boolean.TRUE.equals(isPublic));

        Cv saved = cvRepository.save(cv);
        return toResponse(saved);
    }

    @Transactional
    public CvResponse updateSettings(Long seekerId, Long cvId, UpdateCvSettingsRequest request) {
        Cv cv = requireOwnedCv(seekerId, cvId);
        applyCommonSettings(seekerId, cv, request.title(), request.templateCode(), request.isDefault(), request.isPublic());
        return toResponse(cvRepository.save(cv));
    }

    @Transactional
    public CvResponse updateSettingsWithFile(
            Long seekerId,
            Long cvId,
            MultipartFile replacementFile,
            String title,
            Boolean isDefault,
            Boolean isPublic
    ) {
        Cv cv = requireOwnedCv(seekerId, cvId);

        if (replacementFile != null && !replacementFile.isEmpty()) {
            if (cv.getCvType() != CvType.UPLOAD) {
                throw AppException.badRequest("Chỉ CV dạng tệp tải lên mới hỗ trợ thay thế tệp đính kèm.");
            }
            String newUrl = storageService.storeCvDocument(replacementFile, CV_SUB_DIR, cv.getFileUrl());
            cv.setFileUrl(newUrl);
            cv.setFileName(sanitizeOriginalFilename(replacementFile.getOriginalFilename()));
        }

        applyCommonSettings(seekerId, cv, title, null, isDefault, isPublic);
        return toResponse(cvRepository.save(cv));
    }

    @Transactional
    public void deleteCv(Long seekerId, Long cvId) {
        Cv cv = requireOwnedCv(seekerId, cvId);

        boolean hasActiveApplications = applicationRepository.existsByCvIdAndStatusIn(
                cv.getId(),
                ApplicationStatus.ACTIVE_CV_LOCK_STATUSES
        );
        if (hasActiveApplications) {
            throw AppException.badRequest(
                    "Không thể xóa CV đang được sử dụng trong đơn ứng tuyển đang xử lý (Đã nộp / Đang xem xét / Đã duyệt / Phỏng vấn)."
            );
        }

        cv.setDeletedAt(LocalDateTime.now());
        cv.setDefault(false);
        cv.setPublic(false);
        cvRepository.save(cv);
    }

    // ==================== HELPERS ====================

    private Cv requireOwnedCv(Long seekerId, Long cvId) {
        Cv cv = cvRepository.findByIdAndDeletedAtIsNull(cvId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy CV yêu cầu."));
        if (!Objects.equals(cv.getSeekerId(), seekerId)) {
            throw AppException.forbidden("Bạn không có quyền thao tác trên CV của người dùng khác.");
        }
        return cv;
    }

    private void applyCommonSettings(
            Long seekerId,
            Cv cv,
            String title,
            String templateCode,
            Boolean isDefault,
            Boolean isPublic
    ) {
        if (title != null) {
            cv.setTitle(validateTitle(title));
        }
        if (templateCode != null) {
            if (cv.getCvType() != CvType.ONLINE) {
                throw AppException.badRequest("Chỉ CV trực tuyến mới có thể đổi mẫu hiển thị.");
            }
            cv.setTemplateCode(templateCode);
        }
        if (Boolean.TRUE.equals(isDefault)) {
            cvRepository.clearDefaultForSeekerExcept(seekerId, cv.getId());
            cv.setDefault(true);
        } else if (Boolean.FALSE.equals(isDefault)) {
            cv.setDefault(false);
        }
        if (isPublic != null) {
            cv.setPublic(isPublic);
        }
    }

    private String validateTitle(String rawTitle) {
        if (!StringUtils.hasText(rawTitle)) {
            throw AppException.badRequest("Dữ liệu đầu vào không hợp lệ.", Map.of("title", "Vui lòng nhập tiêu đề CV."));
        }
        String trimmed = rawTitle.trim();
        if (trimmed.length() > MAX_TITLE_LENGTH) {
            throw AppException.badRequest(
                    "Dữ liệu đầu vào không hợp lệ.",
                    Map.of("title", "Tiêu đề CV tối đa " + MAX_TITLE_LENGTH + " ký tự.")
            );
        }
        return trimmed;
    }

    private String sanitizeOriginalFilename(String rawFilename) {
        if (!StringUtils.hasText(rawFilename)) {
            return "cv-document";
        }
        String base = rawFilename.replace("\\", "/");
        int slashIdx = base.lastIndexOf('/');
        if (slashIdx >= 0) {
            base = base.substring(slashIdx + 1);
        }
        base = base.trim();
        if (base.length() > 240) {
            base = base.substring(base.length() - 240);
        }
        return base.isEmpty() ? "cv-document" : base;
    }

    private CvContent normalizeContent(CvContent content) {
        return new CvContent(
                trim(content.fullName()),
                trimOrNull(content.headline()),
                trim(content.email()),
                trimOrNull(content.phone()),
                trimOrNull(content.address()),
                trimOrNull(content.avatarUrl()),
                normalizeGender(content.gender()),
                content.dob(),
                trimOrNull(content.objective()),
                content.education() == null ? List.of() : content.education().stream()
                        .map(e -> new CvContent.EducationItem(trim(e.school()), trimOrNull(e.major()), trimOrNull(e.period())))
                        .toList(),
                content.experience() == null ? List.of() : content.experience().stream()
                        .map(e -> new CvContent.ExperienceItem(trim(e.company()), trim(e.role()), trimOrNull(e.period()), trimOrNull(e.summary())))
                        .toList(),
                content.skills() == null ? List.of() : content.skills().stream()
                        .map(s -> new CvContent.SkillItem(trim(s.name()), Math.max(0, Math.min(100, s.level()))))
                        .toList()
        );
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
                "Giới tính trên CV chỉ chấp nhận Nam, Nữ hoặc Khác.",
                Map.of("content.gender", "Giới tính chỉ chấp nhận Nam, Nữ hoặc Khác.")
        );
    }

    private static String trim(String value) {
        return value == null ? "" : value.trim();
    }

    private static String trimOrNull(String value) {
        return StringUtils.hasText(value) ? value.trim() : null;
    }

    private CvResponse toResponse(Cv cv) {
        long activeApps = applicationRepository.countByCvIdAndStatusIn(
                cv.getId(),
                ApplicationStatus.ACTIVE_CV_LOCK_STATUSES
        );
        return new CvResponse(
                cv.getId(),
                cv.getSeekerId(),
                cv.getTitle(),
                cv.getCvType().name(),
                cv.getTemplateCode(),
                cv.getContentJson(),
                cv.getFileUrl(),
                cv.getFileName(),
                cv.isDefault(),
                cv.isPublic(),
                activeApps,
                cv.getCreatedAt(),
                cv.getUpdatedAt()
        );
    }
}
