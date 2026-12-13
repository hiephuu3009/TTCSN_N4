package com.jobweb.modules.application.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.jobweb.common.AppException;
import com.jobweb.modules.application.dto.ApplicationResponse;
import com.jobweb.modules.application.dto.ApplyJobRequest;
import com.jobweb.modules.application.entity.Application;
import com.jobweb.modules.application.entity.ApplicationHistory;
import com.jobweb.modules.application.entity.ApplicationStatus;
import com.jobweb.modules.application.repository.ApplicationHistoryRepository;
import com.jobweb.modules.application.repository.ApplicationRepository;
import com.jobweb.modules.cv.dto.CvResponse;
import com.jobweb.modules.cv.entity.Cv;
import com.jobweb.modules.cv.repository.CvRepository;
import com.jobweb.modules.cv.service.CvService;
import com.jobweb.modules.job.entity.Job;
import com.jobweb.modules.job.entity.JobStatus;
import com.jobweb.modules.job.repository.JobRepository;
import com.jobweb.modules.notification.entity.Notification;
import com.jobweb.modules.notification.repository.NotificationRepository;
import com.jobweb.modules.user.entity.EmployerProfile;
import com.jobweb.modules.user.entity.SeekerProfile;
import com.jobweb.modules.user.entity.User;
import com.jobweb.modules.user.entity.UserStatus;
import com.jobweb.modules.user.repository.EmployerProfileRepository;
import com.jobweb.modules.user.repository.SeekerProfileRepository;
import com.jobweb.modules.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Objects;

@Service
public class ApplicationService {

    private static final ZoneId ZONE = ZoneId.of("Asia/Ho_Chi_Minh");
    private static final int MAX_COVER_LETTER_LENGTH = 3000;
    private static final int MAX_CV_TITLE_LENGTH = 180;

    private final ApplicationRepository applicationRepository;
    private final ApplicationHistoryRepository applicationHistoryRepository;
    private final JobRepository jobRepository;
    private final CvRepository cvRepository;
    private final CvService cvService;
    private final UserRepository userRepository;
    private final SeekerProfileRepository seekerProfileRepository;
    private final EmployerProfileRepository employerProfileRepository;
    private final NotificationRepository notificationRepository;
    private final ObjectMapper objectMapper;

    public ApplicationService(
            ApplicationRepository applicationRepository,
            ApplicationHistoryRepository applicationHistoryRepository,
            JobRepository jobRepository,
            CvRepository cvRepository,
            CvService cvService,
            UserRepository userRepository,
            SeekerProfileRepository seekerProfileRepository,
            EmployerProfileRepository employerProfileRepository,
            NotificationRepository notificationRepository,
            ObjectMapper objectMapper
    ) {
        this.applicationRepository = applicationRepository;
        this.applicationHistoryRepository = applicationHistoryRepository;
        this.jobRepository = jobRepository;
        this.cvRepository = cvRepository;
        this.cvService = cvService;
        this.userRepository = userRepository;
        this.seekerProfileRepository = seekerProfileRepository;
        this.employerProfileRepository = employerProfileRepository;
        this.notificationRepository = notificationRepository;
        this.objectMapper = objectMapper;
    }

    @Transactional
    public ApplicationResponse applyWithExistingCv(Long seekerId, ApplyJobRequest request) {
        Job job = validateJobAndDuplicate(seekerId, request.jobId());
        String coverLetter = normalizeCoverLetter(request.coverLetter());
        Cv cv = requireOwnedCv(seekerId, request.cvId());
        return persistApplication(seekerId, job, cv, coverLetter);
    }

    @Transactional
    public ApplicationResponse applyMultipart(
            Long seekerId,
            Long jobId,
            Long cvId,
            MultipartFile file,
            String cvTitle,
            String coverLetter
    ) {
        if (jobId == null) {
            throw AppException.badRequest("Dữ liệu đầu vào không hợp lệ.", Map.of("jobId", "Vui lòng chọn tin tuyển dụng."));
        }
        Job job = validateJobAndDuplicate(seekerId, jobId);
        String normalizedCoverLetter = normalizeCoverLetter(coverLetter);

        Cv cv;
        if (file != null && !file.isEmpty()) {
            String resolvedTitle = resolveUploadedCvTitle(cvTitle, file.getOriginalFilename());
            CvResponse uploaded = cvService.uploadCv(seekerId, resolvedTitle, file, null, false);
            cv = cvRepository.findByIdAndDeletedAtIsNull(uploaded.id())
                    .orElseThrow(() -> AppException.notFound("Không tìm thấy CV vừa tải lên."));
        } else if (cvId != null) {
            cv = requireOwnedCv(seekerId, cvId);
        } else {
            throw AppException.badRequest(
                    "Vui lòng chọn CV có sẵn hoặc tải lên tệp CV mới.",
                    Map.of("cvId", "Vui lòng chọn CV có sẵn hoặc tải lên tệp CV mới.")
            );
        }

        return persistApplication(seekerId, job, cv, normalizedCoverLetter);
    }

    // ==================== INTERNAL FLOW ====================

    private Job validateJobAndDuplicate(Long seekerId, Long jobId) {
        Job job = jobRepository.findByIdAndDeletedAtIsNull(jobId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy tin tuyển dụng."));

        if (job.getStatus() != JobStatus.APPROVED) {
            throw AppException.badRequest("Chỉ có thể ứng tuyển vào tin tuyển dụng đang ở trạng thái Đang tuyển.");
        }

        User employer = userRepository.findByIdAndDeletedAtIsNull(job.getEmployerId()).orElse(null);
        if (employer == null || employer.getStatus() != UserStatus.ACTIVE) {
            throw AppException.badRequest("Tin tuyển dụng hiện không còn tiếp nhận hồ sơ.");
        }

        LocalDate today = LocalDate.now(ZONE);
        if (job.getDeadline() != null && job.getDeadline().isBefore(today)) {
            throw AppException.badRequest("Tin tuyển dụng đã quá hạn nộp hồ sơ.");
        }

        if (job.isFilled()) {
            throw AppException.badRequest("Tin tuyển dụng này đã tuyển đủ số lượng, không còn tiếp nhận hồ sơ mới.");
        }

        boolean alreadyApplied = applicationRepository.existsBySeekerIdAndJobIdAndStatusNot(
                seekerId,
                jobId,
                ApplicationStatus.WITHDRAWN
        );
        if (alreadyApplied) {
            throw AppException.conflict("Bạn đã ứng tuyển vào vị trí này trước đó.");
        }

        return job;
    }

    private Cv requireOwnedCv(Long seekerId, Long cvId) {
        Cv cv = cvRepository.findByIdAndDeletedAtIsNull(cvId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy CV đã chọn."));
        if (!Objects.equals(cv.getSeekerId(), seekerId)) {
            throw AppException.forbidden("Bạn không có quyền sử dụng CV của người dùng khác.");
        }
        return cv;
    }

    private ApplicationResponse persistApplication(Long seekerId, Job job, Cv cv, String coverLetter) {
        User seeker = userRepository.findByIdAndDeletedAtIsNull(seekerId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy tài khoản ứng viên."));
        SeekerProfile seekerProfile = seekerProfileRepository.findById(seekerId).orElse(null);
        EmployerProfile employerProfile = employerProfileRepository.findById(job.getEmployerId()).orElse(null);

        Map<String, Object> snapshot = buildCvSnapshot(cv, seeker, seekerProfile);

        Application application = new Application();
        application.setJobId(job.getId());
        application.setSeekerId(seekerId);
        application.setCvId(cv.getId());
        application.setCvSnapshotJson(snapshot);
        application.setCoverLetter(coverLetter);
        application.setStatus(ApplicationStatus.SUBMITTED);

        Application saved = applicationRepository.save(application);

        ApplicationHistory history = new ApplicationHistory();
        history.setApplicationId(saved.getId());
        history.setActorId(seekerId);
        history.setFromStatus(null);
        history.setToStatus(ApplicationStatus.SUBMITTED.name());
        history.setNote("Ứng viên nộp hồ sơ ứng tuyển.");
        applicationHistoryRepository.save(history);

        String seekerName = seekerProfile != null && StringUtils.hasText(seekerProfile.getFullName())
                ? seekerProfile.getFullName()
                : seeker.getUsername();

        Notification notification = new Notification();
        notification.setUserId(job.getEmployerId());
        notification.setType("NEW_APPLICATION");
        notification.setTitle("Có hồ sơ ứng tuyển mới");
        notification.setContent(String.format(
                "Ứng viên %s vừa nộp hồ sơ ứng tuyển vào vị trí \"%s\".",
                seekerName,
                job.getTitle()
        ));
        notification.setReferenceUrl("/employer/candidates?jobId=" + job.getId() + "&applicationId=" + saved.getId());
        notificationRepository.save(notification);

        return new ApplicationResponse(
                saved.getId(),
                job.getId(),
                job.getTitle(),
                job.getEmployerId(),
                employerProfile == null ? null : employerProfile.getCompanyName(),
                saved.getSeekerId(),
                saved.getCvId(),
                saved.getCvSnapshotJson(),
                saved.getCoverLetter(),
                saved.getStatus().name(),
                saved.getCreatedAt(),
                saved.getUpdatedAt()
        );
    }

    private Map<String, Object> buildCvSnapshot(Cv cv, User seeker, SeekerProfile seekerProfile) {
        Map<String, Object> snapshot = new LinkedHashMap<>();
        snapshot.put("cvId", cv.getId());
        snapshot.put("title", cv.getTitle());
        snapshot.put("cvType", cv.getCvType().name());
        snapshot.put("templateCode", cv.getTemplateCode());
        snapshot.put("fileUrl", cv.getFileUrl());
        snapshot.put("fileName", cv.getFileName());

        if (cv.getContentJson() != null) {
            Map<String, Object> contentCopy = objectMapper.convertValue(
                    cv.getContentJson(),
                    new TypeReference<>() {}
            );
            snapshot.put("content", contentCopy);
        } else {
            snapshot.put("content", null);
        }

        Map<String, Object> seekerInfo = new LinkedHashMap<>();
        seekerInfo.put("userId", seeker.getId());
        seekerInfo.put("fullName", seekerProfile != null ? seekerProfile.getFullName() : seeker.getUsername());
        seekerInfo.put("email", seeker.getEmail());
        seekerInfo.put("phone", seeker.getPhone());
        seekerInfo.put("address", seekerProfile != null ? seekerProfile.getAddress() : null);
        seekerInfo.put("avatarUrl", seekerProfile != null ? seekerProfile.getAvatarUrl() : null);
        snapshot.put("seeker", seekerInfo);
        snapshot.put("capturedAt", LocalDateTime.now(ZONE).toString());

        return snapshot;
    }

    private String normalizeCoverLetter(String raw) {
        if (!StringUtils.hasText(raw)) {
            return null;
        }
        String trimmed = raw.trim();
        if (trimmed.length() > MAX_COVER_LETTER_LENGTH) {
            throw AppException.badRequest(
                    "Dữ liệu đầu vào không hợp lệ.",
                    Map.of("coverLetter", "Thư giới thiệu tối đa " + MAX_COVER_LETTER_LENGTH + " ký tự.")
            );
        }
        return trimmed;
    }

    private String resolveUploadedCvTitle(String rawTitle, String originalFilename) {
        if (StringUtils.hasText(rawTitle)) {
            String trimmed = rawTitle.trim();
            return trimmed.length() > MAX_CV_TITLE_LENGTH ? trimmed.substring(0, MAX_CV_TITLE_LENGTH) : trimmed;
        }
        if (StringUtils.hasText(originalFilename)) {
            String base = originalFilename.replace("\\", "/");
            int slash = base.lastIndexOf('/');
            if (slash >= 0) {
                base = base.substring(slash + 1);
            }
            int dot = base.lastIndexOf('.');
            if (dot > 0) {
                base = base.substring(0, dot);
            }
            base = base.trim();
            if (!base.isEmpty()) {
                return base.length() > MAX_CV_TITLE_LENGTH ? base.substring(0, MAX_CV_TITLE_LENGTH) : base;
            }
        }
        return "CV ứng tuyển";
    }
}
