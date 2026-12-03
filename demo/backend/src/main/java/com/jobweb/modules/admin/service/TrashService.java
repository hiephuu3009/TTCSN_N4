package com.jobweb.modules.admin.service;

import com.jobweb.common.AppException;
import com.jobweb.modules.admin.dto.TrashItemResponse;
import com.jobweb.modules.cv.entity.Cv;
import com.jobweb.modules.cv.repository.CvRepository;
import com.jobweb.modules.job.entity.Job;
import com.jobweb.modules.job.repository.JobRepository;
import com.jobweb.modules.storage.StorageService;
import com.jobweb.modules.user.entity.EmployerProfile;
import com.jobweb.modules.user.entity.Role;
import com.jobweb.modules.user.entity.SeekerProfile;
import com.jobweb.modules.user.entity.User;
import com.jobweb.modules.user.entity.UserStatus;
import com.jobweb.modules.user.repository.CategoryRepository;
import com.jobweb.modules.user.repository.EmployerProfileRepository;
import com.jobweb.modules.user.repository.SeekerProfileRepository;
import com.jobweb.modules.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;

@Service
public class TrashService {

    public static final int RETENTION_DAYS = 30;

    private final CvRepository cvRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final SeekerProfileRepository seekerProfileRepository;
    private final EmployerProfileRepository employerProfileRepository;
    private final CategoryRepository categoryRepository;
    private final StorageService storageService;
    private final AuditLogService auditLogService;

    public TrashService(
            CvRepository cvRepository,
            JobRepository jobRepository,
            UserRepository userRepository,
            SeekerProfileRepository seekerProfileRepository,
            EmployerProfileRepository employerProfileRepository,
            CategoryRepository categoryRepository,
            StorageService storageService,
            AuditLogService auditLogService
    ) {
        this.cvRepository = cvRepository;
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
        this.seekerProfileRepository = seekerProfileRepository;
        this.employerProfileRepository = employerProfileRepository;
        this.categoryRepository = categoryRepository;
        this.storageService = storageService;
        this.auditLogService = auditLogService;
    }

    @Transactional(readOnly = true)
    public List<TrashItemResponse> listTrash(Long currentUserId, Role role, String typeFilter) {
        String normalizedType = StringUtils.hasText(typeFilter) ? normalizeType(typeFilter) : null;
        List<TrashItemResponse> result = new ArrayList<>();

        if (role == Role.SEEKER) {
            if (normalizedType == null || "CV".equals(normalizedType)) {
                cvRepository.findBySeekerIdAndDeletedAtIsNotNullOrderByDeletedAtDesc(currentUserId)
                        .forEach(cv -> result.add(toCvTrashItem(cv)));
            }
        } else if (role == Role.EMPLOYER) {
            if (normalizedType == null || "JOB".equals(normalizedType)) {
                jobRepository.findByEmployerIdAndDeletedAtIsNotNullOrderByDeletedAtDesc(currentUserId)
                        .forEach(job -> result.add(toJobTrashItem(job)));
            }
        } else if (role == Role.ADMIN) {
            if (normalizedType == null || "CV".equals(normalizedType)) {
                cvRepository.findByDeletedAtIsNotNullOrderByDeletedAtDesc()
                        .forEach(cv -> result.add(toCvTrashItem(cv)));
            }
            if (normalizedType == null || "JOB".equals(normalizedType)) {
                jobRepository.findByDeletedAtIsNotNullOrderByDeletedAtDesc()
                        .forEach(job -> result.add(toJobTrashItem(job)));
            }
            if (normalizedType == null || "USER".equals(normalizedType)) {
                userRepository.findByDeletedAtIsNotNullOrderByDeletedAtDesc()
                        .forEach(user -> result.add(toUserTrashItem(user)));
            }
        }

        result.sort(Comparator.comparing(TrashItemResponse::deletedAt, Comparator.nullsLast(Comparator.reverseOrder())));
        return result;
    }

    @Transactional
    public Map<String, Object> restoreItem(Long currentUserId, Role role, String rawType, Long id, String clientIp) {
        String type = normalizeType(rawType);
        switch (type) {
            case "CV" -> restoreCv(currentUserId, role, id, clientIp);
            case "JOB" -> restoreJob(currentUserId, role, id, clientIp);
            case "USER" -> restoreUser(currentUserId, role, id, clientIp);
            default -> throw AppException.badRequest("Loại dữ liệu Thùng rác không hợp lệ.");
        }
        return Map.of("type", type, "id", id, "restored", true);
    }

    @Transactional
    public void purgeItem(Long currentUserId, Role role, String rawType, Long id, String clientIp) {
        String type = normalizeType(rawType);
        switch (type) {
            case "CV" -> purgeCv(currentUserId, role, id, clientIp);
            case "JOB" -> purgeJob(currentUserId, role, id, clientIp);
            case "USER" -> purgeUser(currentUserId, role, id, clientIp);
            default -> throw AppException.badRequest("Loại dữ liệu Thùng rác không hợp lệ.");
        }
    }

    @Transactional
    public int purgeExpiredItems(int retentionDays) {
        LocalDateTime cutoff = LocalDateTime.now().minusDays(retentionDays);
        int count = 0;

        for (Cv cv : cvRepository.findByDeletedAtBefore(cutoff)) {
            deleteCvPhysicalFile(cv);
            cvRepository.delete(cv);
            count++;
        }
        for (Job job : jobRepository.findByDeletedAtBefore(cutoff)) {
            jobRepository.delete(job);
            count++;
        }
        for (User user : userRepository.findByDeletedAtBefore(cutoff)) {
            deleteUserPhysicalFiles(user.getId());
            userRepository.delete(user);
            count++;
        }
        return count;
    }

    // ==================== RESTORE ====================

    private void restoreCv(Long currentUserId, Role role, Long cvId, String clientIp) {
        Cv cv = cvRepository.findById(cvId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy CV trong Thùng rác."));
        if (cv.getDeletedAt() == null) {
            throw AppException.badRequest("CV này không nằm trong Thùng rác.");
        }
        if (role != Role.ADMIN && !Objects.equals(cv.getSeekerId(), currentUserId)) {
            throw AppException.forbidden("Bạn không có quyền khôi phục CV của người dùng khác.");
        }

        // Kiểm tra ràng buộc khóa ngoại: chủ sở hữu CV phải đang tồn tại và chưa bị xóa mềm
        User owner = userRepository.findByIdAndDeletedAtIsNull(cv.getSeekerId()).orElse(null);
        if (owner == null) {
            throw AppException.conflict("Không thể khôi phục CV vì tài khoản chủ sở hữu hiện đã bị xóa.");
        }

        cv.setDeletedAt(null);
        cv.setDefault(false);
        cvRepository.save(cv);

        if (role == Role.ADMIN) {
            auditLogService.record(currentUserId, "ADMIN_RESTORE_TRASH", "CV", cvId, "Khôi phục CV: " + cv.getTitle(), clientIp);
        }
    }

    private void restoreJob(Long currentUserId, Role role, Long jobId, String clientIp) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy tin tuyển dụng trong Thùng rác."));
        if (job.getDeletedAt() == null) {
            throw AppException.badRequest("Tin tuyển dụng này không nằm trong Thùng rác.");
        }
        if (role != Role.ADMIN && !Objects.equals(job.getEmployerId(), currentUserId)) {
            throw AppException.forbidden("Bạn không có quyền khôi phục tin tuyển dụng của nhà tuyển dụng khác.");
        }

        User employer = userRepository.findByIdAndDeletedAtIsNull(job.getEmployerId()).orElse(null);
        if (employer == null) {
            throw AppException.conflict("Không thể khôi phục tin tuyển dụng vì tài khoản Nhà tuyển dụng hiện đã bị xóa.");
        }

        if (job.getIndustryId() != null && !categoryRepository.existsById(job.getIndustryId())) {
            job.setIndustryId(null);
        }

        job.setDeletedAt(null);
        jobRepository.save(job);

        if (role == Role.ADMIN) {
            auditLogService.record(currentUserId, "ADMIN_RESTORE_TRASH", "JOB", jobId, "Khôi phục tin: " + job.getTitle(), clientIp);
        }
    }

    private void restoreUser(Long currentUserId, Role role, Long userId, String clientIp) {
        if (role != Role.ADMIN) {
            throw AppException.forbidden("Chỉ Quản trị viên mới có quyền khôi phục tài khoản người dùng.");
        }
        User user = userRepository.findById(userId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy tài khoản trong Thùng rác."));
        if (user.getDeletedAt() == null) {
            throw AppException.badRequest("Tài khoản này không nằm trong Thùng rác.");
        }

        if (userRepository.existsByEmailIgnoreCaseAndDeletedAtIsNullAndIdNot(user.getEmail(), userId)) {
            throw AppException.conflict("Không thể khôi phục vì email " + user.getEmail() + " đã được tài khoản khác sử dụng.");
        }
        if (userRepository.existsByPhoneAndDeletedAtIsNullAndIdNot(user.getPhone(), userId)) {
            throw AppException.conflict("Không thể khôi phục vì số điện thoại " + user.getPhone() + " đã được tài khoản khác sử dụng.");
        }
        if (userRepository.existsByUsernameIgnoreCaseAndDeletedAtIsNullAndIdNot(user.getUsername(), userId)) {
            throw AppException.conflict("Không thể khôi phục vì tên đăng nhập @" + user.getUsername() + " đã tồn tại.");
        }

        user.setDeletedAt(null);
        user.setStatus(UserStatus.ACTIVE);
        userRepository.save(user);

        auditLogService.record(currentUserId, "ADMIN_RESTORE_TRASH", "USER", userId, "Khôi phục tài khoản @" + user.getUsername(), clientIp);
    }

    // ==================== PERMANENT PURGE ====================

    private void purgeCv(Long currentUserId, Role role, Long cvId, String clientIp) {
        Cv cv = cvRepository.findById(cvId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy CV trong Thùng rác."));
        if (cv.getDeletedAt() == null) {
            throw AppException.badRequest("Chỉ có thể xóa vĩnh viễn CV đang nằm trong Thùng rác.");
        }
        if (role != Role.ADMIN && !Objects.equals(cv.getSeekerId(), currentUserId)) {
            throw AppException.forbidden("Bạn không có quyền xóa vĩnh viễn CV của người dùng khác.");
        }

        String title = cv.getTitle();
        deleteCvPhysicalFile(cv);
        cvRepository.delete(cv);

        if (role == Role.ADMIN) {
            auditLogService.record(currentUserId, "ADMIN_PURGE_TRASH", "CV", cvId, "Xóa vĩnh viễn CV: " + title, clientIp);
        }
    }

    private void purgeJob(Long currentUserId, Role role, Long jobId, String clientIp) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy tin tuyển dụng trong Thùng rác."));
        if (job.getDeletedAt() == null) {
            throw AppException.badRequest("Chỉ có thể xóa vĩnh viễn tin đang nằm trong Thùng rác.");
        }
        if (role != Role.ADMIN && !Objects.equals(job.getEmployerId(), currentUserId)) {
            throw AppException.forbidden("Bạn không có quyền xóa vĩnh viễn tin của nhà tuyển dụng khác.");
        }

        String title = job.getTitle();
        jobRepository.delete(job);

        if (role == Role.ADMIN) {
            auditLogService.record(currentUserId, "ADMIN_PURGE_TRASH", "JOB", jobId, "Xóa vĩnh viễn tin: " + title, clientIp);
        }
    }

    private void purgeUser(Long currentUserId, Role role, Long userId, String clientIp) {
        if (role != Role.ADMIN) {
            throw AppException.forbidden("Chỉ Quản trị viên mới có quyền xóa vĩnh viễn tài khoản người dùng.");
        }
        User user = userRepository.findById(userId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy tài khoản trong Thùng rác."));
        if (user.getDeletedAt() == null) {
            throw AppException.badRequest("Chỉ có thể xóa vĩnh viễn tài khoản đang nằm trong Thùng rác.");
        }

        String username = user.getUsername();
        deleteUserPhysicalFiles(userId);
        userRepository.delete(user);

        auditLogService.record(currentUserId, "ADMIN_PURGE_TRASH", "USER", userId, "Xóa vĩnh viễn tài khoản @" + username, clientIp);
    }

    private void deleteCvPhysicalFile(Cv cv) {
        if (StringUtils.hasText(cv.getFileUrl())) {
            storageService.deleteFile(cv.getFileUrl());
        }
    }

    private void deleteUserPhysicalFiles(Long userId) {
        seekerProfileRepository.findById(userId)
                .map(SeekerProfile::getAvatarUrl)
                .filter(StringUtils::hasText)
                .ifPresent(storageService::deleteFile);
        employerProfileRepository.findById(userId)
                .map(EmployerProfile::getLogoUrl)
                .filter(StringUtils::hasText)
                .ifPresent(storageService::deleteFile);
        cvRepository.findBySeekerId(userId).forEach(this::deleteCvPhysicalFile);
    }

    // ==================== MAPPERS ====================

    private String normalizeType(String raw) {
        if (!StringUtils.hasText(raw)) {
            throw AppException.badRequest("Thiếu loại đối tượng Thùng rác.");
        }
        String upper = raw.trim().toUpperCase(Locale.ROOT);
        if (!List.of("CV", "JOB", "USER").contains(upper)) {
            throw AppException.badRequest("Loại đối tượng Thùng rác chỉ chấp nhận CV, JOB hoặc USER.");
        }
        return upper;
    }

    private TrashItemResponse toCvTrashItem(Cv cv) {
        LocalDateTime deletedAt = cv.getDeletedAt();
        LocalDateTime expiresAt = deletedAt.plusDays(RETENTION_DAYS);
        long daysLeft = Math.max(0, Duration.between(LocalDateTime.now(), expiresAt).toDays());
        return new TrashItemResponse(
                "CV",
                cv.getId(),
                cv.getTitle(),
                cv.getCvType().name() + (StringUtils.hasText(cv.getFileName()) ? " · " + cv.getFileName() : ""),
                cv.getSeekerId(),
                "Ứng viên #" + cv.getSeekerId(),
                deletedAt,
                expiresAt,
                daysLeft
        );
    }

    private TrashItemResponse toJobTrashItem(Job job) {
        LocalDateTime deletedAt = job.getDeletedAt();
        LocalDateTime expiresAt = deletedAt.plusDays(RETENTION_DAYS);
        long daysLeft = Math.max(0, Duration.between(LocalDateTime.now(), expiresAt).toDays());
        return new TrashItemResponse(
                "JOB",
                job.getId(),
                job.getTitle(),
                job.getLocation() + " · " + job.getStatus().name(),
                job.getEmployerId(),
                "NTD #" + job.getEmployerId(),
                deletedAt,
                expiresAt,
                daysLeft
        );
    }

    private TrashItemResponse toUserTrashItem(User user) {
        LocalDateTime deletedAt = user.getDeletedAt();
        LocalDateTime expiresAt = deletedAt.plusDays(RETENTION_DAYS);
        long daysLeft = Math.max(0, Duration.between(LocalDateTime.now(), expiresAt).toDays());
        return new TrashItemResponse(
                "USER",
                user.getId(),
                "@" + user.getUsername() + " (" + user.getRole().name() + ")",
                user.getEmail() + " · " + user.getPhone(),
                user.getId(),
                user.getUsername(),
                deletedAt,
                expiresAt,
                daysLeft
        );
    }
}
