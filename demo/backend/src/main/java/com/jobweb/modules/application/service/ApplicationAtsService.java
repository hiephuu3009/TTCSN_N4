package com.jobweb.modules.application.service;

import com.jobweb.common.AppException;
import com.jobweb.modules.application.dto.ApplicationHistoryItemResponse;
import com.jobweb.modules.application.dto.EmployerApplicationResponse;
import com.jobweb.modules.application.dto.SeekerApplicationDetailResponse;
import com.jobweb.modules.application.dto.SeekerApplicationSummaryResponse;
import com.jobweb.modules.application.dto.UpdateApplicationStatusRequest;
import com.jobweb.modules.application.entity.Application;
import com.jobweb.modules.application.entity.ApplicationHistory;
import com.jobweb.modules.application.entity.ApplicationStatus;
import com.jobweb.modules.application.repository.ApplicationHistoryRepository;
import com.jobweb.modules.application.repository.ApplicationRepository;
import com.jobweb.modules.job.entity.Job;
import com.jobweb.modules.job.repository.JobRepository;
import com.jobweb.modules.notification.entity.Notification;
import com.jobweb.modules.notification.repository.NotificationRepository;
import com.jobweb.modules.user.entity.EmployerProfile;
import com.jobweb.modules.user.entity.Role;
import com.jobweb.modules.user.entity.SeekerProfile;
import com.jobweb.modules.user.entity.User;
import com.jobweb.modules.user.repository.EmployerProfileRepository;
import com.jobweb.modules.user.repository.SeekerProfileRepository;
import com.jobweb.modules.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.format.DateTimeFormatter;
import java.util.Collection;
import java.util.Collections;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class ApplicationAtsService {

    private static final DateTimeFormatter VN_DATE_TIME = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");

    private static final Set<ApplicationStatus> EMPLOYER_ALLOWED_TARGETS = Set.of(
            ApplicationStatus.REVIEWING,
            ApplicationStatus.ACCEPTED,
            ApplicationStatus.INTERVIEW,
            ApplicationStatus.HIRED,
            ApplicationStatus.REJECTED
    );

    private final ApplicationRepository applicationRepository;
    private final ApplicationHistoryRepository applicationHistoryRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final SeekerProfileRepository seekerProfileRepository;
    private final EmployerProfileRepository employerProfileRepository;
    private final NotificationRepository notificationRepository;

    public ApplicationAtsService(
            ApplicationRepository applicationRepository,
            ApplicationHistoryRepository applicationHistoryRepository,
            JobRepository jobRepository,
            UserRepository userRepository,
            SeekerProfileRepository seekerProfileRepository,
            EmployerProfileRepository employerProfileRepository,
            NotificationRepository notificationRepository
    ) {
        this.applicationRepository = applicationRepository;
        this.applicationHistoryRepository = applicationHistoryRepository;
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
        this.seekerProfileRepository = seekerProfileRepository;
        this.employerProfileRepository = employerProfileRepository;
        this.notificationRepository = notificationRepository;
    }

    // ==================== SEEKER FLOWS ====================

    @Transactional(readOnly = true)
    public List<SeekerApplicationSummaryResponse> listSeekerApplications(Long seekerId, String statusFilter) {
        ApplicationStatus parsedStatus = parseOptionalStatus(statusFilter);
        List<Application> apps = parsedStatus == null
                ? applicationRepository.findBySeekerIdOrderByUpdatedAtDescIdDesc(seekerId)
                : applicationRepository.findBySeekerIdAndStatusOrderByUpdatedAtDescIdDesc(seekerId, parsedStatus);

        if (apps.isEmpty()) {
            return List.of();
        }

        Set<Long> jobIds = apps.stream().map(Application::getJobId).collect(Collectors.toSet());
        Map<Long, Job> jobMap = jobRepository.findAllById(jobIds).stream()
                .collect(Collectors.toMap(Job::getId, Function.identity()));

        Set<Long> employerIds = jobMap.values().stream().map(Job::getEmployerId).collect(Collectors.toSet());
        Map<Long, EmployerProfile> employerMap = employerIds.isEmpty()
                ? Collections.emptyMap()
                : employerProfileRepository.findAllById(employerIds).stream()
                .collect(Collectors.toMap(EmployerProfile::getUserId, Function.identity()));

        return apps.stream()
                .map(app -> {
                    Job job = jobMap.get(app.getJobId());
                    EmployerProfile emp = job != null ? employerMap.get(job.getEmployerId()) : null;
                    return toSeekerSummary(app, job, emp);
                })
                .toList();
    }

    @Transactional(readOnly = true)
    public SeekerApplicationDetailResponse getSeekerApplicationDetail(Long seekerId, Long applicationId) {
        Application app = requireSeekerOwnedApplication(seekerId, applicationId);
        Job job = jobRepository.findById(app.getJobId()).orElse(null);
        EmployerProfile emp = job != null ? employerProfileRepository.findById(job.getEmployerId()).orElse(null) : null;
        List<ApplicationHistoryItemResponse> histories = loadHistoryResponses(app.getId());
        return toSeekerDetail(app, job, emp, histories);
    }

    @Transactional
    public SeekerApplicationDetailResponse withdrawApplication(Long seekerId, Long applicationId) {
        Application app = requireSeekerOwnedApplication(seekerId, applicationId);
        if (app.getStatus() != ApplicationStatus.SUBMITTED) {
            throw AppException.badRequest("Chỉ có thể rút hồ sơ khi đang ở trạng thái Đã nộp (SUBMITTED).");
        }

        ApplicationStatus previous = app.getStatus();
        app.setStatus(ApplicationStatus.WITHDRAWN);
        Application saved = applicationRepository.save(app);

        ApplicationHistory history = new ApplicationHistory();
        history.setApplicationId(saved.getId());
        history.setActorId(seekerId);
        history.setFromStatus(previous.name());
        history.setToStatus(ApplicationStatus.WITHDRAWN.name());
        history.setNote("Ứng viên chủ động rút hồ sơ ứng tuyển.");
        applicationHistoryRepository.save(history);

        Job job = jobRepository.findById(saved.getJobId()).orElse(null);
        EmployerProfile emp = job != null ? employerProfileRepository.findById(job.getEmployerId()).orElse(null) : null;

        if (job != null) {
            String seekerName = resolveSeekerDisplayName(seekerId, saved.getCvSnapshotJson());
            Notification notification = new Notification();
            notification.setUserId(job.getEmployerId());
            notification.setType("APPLICATION_WITHDRAWN");
            notification.setTitle("Ứng viên đã rút hồ sơ");
            notification.setContent(String.format(
                    "Ứng viên %s đã rút hồ sơ ứng tuyển khỏi vị trí \"%s\".",
                    seekerName,
                    job.getTitle()
            ));
            notification.setReferenceUrl("/employer/candidates?jobId=" + job.getId() + "&applicationId=" + saved.getId());
            notificationRepository.save(notification);
        }

        List<ApplicationHistoryItemResponse> histories = loadHistoryResponses(saved.getId());
        return toSeekerDetail(saved, job, emp, histories);
    }

    // ==================== EMPLOYER FLOWS ====================

    @Transactional(readOnly = true)
    public List<EmployerApplicationResponse> listEmployerApplications(Long employerId, Long jobId, String statusFilter) {
        ApplicationStatus parsedStatus = parseOptionalStatus(statusFilter);

        List<Job> employerJobs = jobRepository.findByEmployerIdOrderByUpdatedAtDescIdDesc(employerId);
        Map<Long, Job> jobMap = employerJobs.stream()
                .collect(Collectors.toMap(Job::getId, Function.identity()));

        List<Application> apps;
        if (jobId != null) {
            Job targetJob = jobMap.get(jobId);
            if (targetJob == null) {
                Job existing = jobRepository.findById(jobId).orElse(null);
                if (existing == null) {
                    throw AppException.notFound("Không tìm thấy tin tuyển dụng.");
                }
                throw AppException.forbidden("Bạn không có quyền xem hồ sơ ứng tuyển của tin tuyển dụng khác.");
            }
            apps = parsedStatus == null
                    ? applicationRepository.findByJobIdOrderByCreatedAtDescIdDesc(jobId)
                    : applicationRepository.findByJobIdAndStatusOrderByCreatedAtDescIdDesc(jobId, parsedStatus);
        } else {
            if (jobMap.isEmpty()) {
                return List.of();
            }
            apps = parsedStatus == null
                    ? applicationRepository.findByJobIdInOrderByCreatedAtDescIdDesc(jobMap.keySet())
                    : applicationRepository.findByJobIdInAndStatusOrderByCreatedAtDescIdDesc(jobMap.keySet(), parsedStatus);
        }

        if (apps.isEmpty()) {
            return List.of();
        }

        Set<Long> seekerIds = apps.stream().map(Application::getSeekerId).collect(Collectors.toSet());
        Map<Long, User> seekerUsers = userRepository.findAllById(seekerIds).stream()
                .collect(Collectors.toMap(User::getId, Function.identity()));
        Map<Long, SeekerProfile> seekerProfiles = seekerProfileRepository.findAllById(seekerIds).stream()
                .collect(Collectors.toMap(SeekerProfile::getUserId, Function.identity()));

        List<Long> appIds = apps.stream().map(Application::getId).toList();
        Map<Long, List<ApplicationHistoryItemResponse>> historyMap = loadHistoryResponsesBatch(appIds);

        return apps.stream()
                .map(app -> toEmployerResponse(
                        app,
                        jobMap.get(app.getJobId()),
                        seekerUsers.get(app.getSeekerId()),
                        seekerProfiles.get(app.getSeekerId()),
                        historyMap.getOrDefault(app.getId(), List.of())
                ))
                .toList();
    }

    @Transactional
    public EmployerApplicationResponse updateApplicationStatus(
            Long employerId,
            Long applicationId,
            UpdateApplicationStatusRequest request
    ) {
        Application app = applicationRepository.findById(applicationId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy hồ sơ ứng tuyển."));

        Job job = jobRepository.findById(app.getJobId())
                .orElseThrow(() -> AppException.notFound("Không tìm thấy tin tuyển dụng tương ứng."));

        if (!Objects.equals(job.getEmployerId(), employerId)) {
            throw AppException.forbidden("Bạn không có quyền xử lý hồ sơ ứng tuyển của nhà tuyển dụng khác.");
        }

        if (app.getStatus() == ApplicationStatus.WITHDRAWN) {
            throw AppException.badRequest("Ứng viên đã rút hồ sơ này, không thể cập nhật trạng thái.");
        }

        ApplicationStatus targetStatus = parseEmployerTargetStatus(request.status());
        String feedback = normalizeOptional(request.employerFeedback());
        String interviewLocation = normalizeOptional(request.interviewLocation());
        String customNote = normalizeOptional(request.note());

        Map<String, String> fieldErrors = new LinkedHashMap<>();
        if (targetStatus == ApplicationStatus.INTERVIEW) {
            if (request.interviewTime() == null) {
                fieldErrors.put("interviewTime", "Vui lòng chọn thời gian phỏng vấn.");
            }
            if (!StringUtils.hasText(interviewLocation)) {
                fieldErrors.put("interviewLocation", "Vui lòng nhập địa điểm hoặc link phỏng vấn.");
            }
        }
        if (targetStatus == ApplicationStatus.REJECTED && !StringUtils.hasText(feedback)) {
            fieldErrors.put("employerFeedback", "Vui lòng nhập lý do/phản hồi khi từ chối ứng viên.");
        }
        if (!fieldErrors.isEmpty()) {
            throw AppException.badRequest("Dữ liệu cập nhật trạng thái hồ sơ chưa hợp lệ.", fieldErrors);
        }

        ApplicationStatus previous = app.getStatus();
        boolean quotaJustFilled = false;
        if (targetStatus == ApplicationStatus.HIRED && previous != ApplicationStatus.HIRED) {
            if (job.isFilled()) {
                throw AppException.badRequest(
                        String.format(
                                "Tin tuyển dụng \"%s\" đã tuyển đủ số lượng (%d/%d). Vui lòng tăng số lượng tuyển trước khi tuyển thêm.",
                                job.getTitle(), job.getHiredCount(), job.getQuantity()
                        ),
                        Map.of("status", "Tin tuyển dụng đã tuyển đủ chỉ tiêu.")
                );
            }
            job.setHiredCount(job.getHiredCount() + 1);
            job = jobRepository.save(job);
            quotaJustFilled = job.isFilled();
        } else if (previous == ApplicationStatus.HIRED && targetStatus != ApplicationStatus.HIRED) {
            job.setHiredCount(Math.max(0, job.getHiredCount() - 1));
            job = jobRepository.save(job);
        }

        app.setStatus(targetStatus);
        if (feedback != null) {
            app.setEmployerFeedback(feedback);
        }
        if (targetStatus == ApplicationStatus.INTERVIEW) {
            app.setInterviewTime(request.interviewTime());
            app.setInterviewLocation(interviewLocation);
        }

        Application saved = applicationRepository.save(app);

        ApplicationHistory history = new ApplicationHistory();
        history.setApplicationId(saved.getId());
        history.setActorId(employerId);
        history.setFromStatus(previous.name());
        history.setToStatus(targetStatus.name());
        history.setNote(buildStatusHistoryNote(targetStatus, feedback, saved, customNote));
        applicationHistoryRepository.save(history);

        EmployerProfile employerProfile = employerProfileRepository.findById(employerId).orElse(null);
        String companyName = employerProfile != null && StringUtils.hasText(employerProfile.getCompanyName())
                ? employerProfile.getCompanyName()
                : "Nhà tuyển dụng";

        sendSeekerStatusNotification(saved, job, companyName, targetStatus, feedback);

        if (quotaJustFilled) {
            Notification quotaNotif = new Notification();
            quotaNotif.setUserId(employerId);
            quotaNotif.setType("JOB_QUOTA_FILLED");
            quotaNotif.setTitle("Tin tuyển dụng đã tuyển đủ số lượng");
            quotaNotif.setContent(String.format(
                    "Tin tuyển dụng \"%s\" đã đạt chỉ tiêu %d/%d ứng viên. Nút ứng tuyển đã được khóa và tin được giảm ưu tiên đề xuất.",
                    job.getTitle(), job.getHiredCount(), job.getQuantity()
            ));
            quotaNotif.setReferenceUrl("/employer/jobs");
            notificationRepository.save(quotaNotif);
        }

        User seekerUser = userRepository.findById(saved.getSeekerId()).orElse(null);
        SeekerProfile seekerProfile = seekerProfileRepository.findById(saved.getSeekerId()).orElse(null);
        List<ApplicationHistoryItemResponse> histories = loadHistoryResponses(saved.getId());

        return toEmployerResponse(saved, job, seekerUser, seekerProfile, histories);
    }

    // ==================== HELPERS ====================

    private Application requireSeekerOwnedApplication(Long seekerId, Long applicationId) {
        Application app = applicationRepository.findById(applicationId)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy hồ sơ ứng tuyển."));
        if (!Objects.equals(app.getSeekerId(), seekerId)) {
            throw AppException.forbidden("Bạn không có quyền truy cập hồ sơ ứng tuyển của người dùng khác.");
        }
        return app;
    }

    private ApplicationStatus parseOptionalStatus(String raw) {
        if (!StringUtils.hasText(raw)) {
            return null;
        }
        try {
            return ApplicationStatus.valueOf(raw.trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException ex) {
            throw AppException.badRequest(
                    "Trạng thái lọc hồ sơ không hợp lệ.",
                    Map.of("status", "Trạng thái hồ sơ không hợp lệ.")
            );
        }
    }

    private ApplicationStatus parseEmployerTargetStatus(String raw) {
        ApplicationStatus parsed = parseOptionalStatus(raw);
        if (parsed == null || !EMPLOYER_ALLOWED_TARGETS.contains(parsed)) {
            throw AppException.badRequest(
                    "Trạng thái cập nhật không hợp lệ.",
                    Map.of("status", "Chỉ hỗ trợ chuyển sang REVIEWING, ACCEPTED, INTERVIEW, HIRED hoặc REJECTED.")
            );
        }
        return parsed;
    }

    private String normalizeOptional(String raw) {
        return StringUtils.hasText(raw) ? raw.trim() : null;
    }

    private String buildStatusHistoryNote(
            ApplicationStatus target,
            String feedback,
            Application app,
            String customNote
    ) {
        if (StringUtils.hasText(customNote)) {
            return customNote;
        }
        return switch (target) {
            case REVIEWING -> StringUtils.hasText(feedback)
                    ? "Nhà tuyển dụng đang xem xét hồ sơ: " + feedback
                    : "Nhà tuyển dụng đã tiếp nhận và bắt đầu xem xét hồ sơ.";
            case ACCEPTED -> StringUtils.hasText(feedback)
                    ? "Hồ sơ phù hợp: " + feedback
                    : "Nhà tuyển dụng đánh giá hồ sơ phù hợp với vị trí tuyển dụng.";
            case INTERVIEW -> {
                String timeText = app.getInterviewTime() != null ? app.getInterviewTime().format(VN_DATE_TIME) : "";
                String base = String.format("Mời phỏng vấn lúc %s tại %s.", timeText, app.getInterviewLocation());
                yield StringUtils.hasText(feedback) ? base + " Ghi chú: " + feedback : base;
            }
            case HIRED -> StringUtils.hasText(feedback)
                    ? "Đã tuyển chính thức: " + feedback
                    : "Nhà tuyển dụng đã xác nhận tuyển dụng ứng viên cho vị trí này.";
            case REJECTED -> "Từ chối hồ sơ. Phản hồi: " + feedback;
            default -> "Cập nhật trạng thái hồ sơ.";
        };
    }

    private void sendSeekerStatusNotification(
            Application app,
            Job job,
            String companyName,
            ApplicationStatus target,
            String feedback
    ) {
        String title;
        String content;
        switch (target) {
            case REVIEWING -> {
                title = "Hồ sơ đang được xem xét";
                content = String.format(
                        "%s đã bắt đầu xem xét hồ sơ ứng tuyển của bạn cho vị trí \"%s\".",
                        companyName, job.getTitle()
                );
            }
            case ACCEPTED -> {
                title = "Hồ sơ được đánh giá phù hợp";
                content = String.format(
                        "%s đã chấp nhận hồ sơ của bạn cho vị trí \"%s\"%s",
                        companyName,
                        job.getTitle(),
                        StringUtils.hasText(feedback) ? ". Phản hồi: " + feedback : "."
                );
            }
            case INTERVIEW -> {
                String timeText = app.getInterviewTime() != null ? app.getInterviewTime().format(VN_DATE_TIME) : "";
                title = "Thư mời phỏng vấn mới";
                content = String.format(
                        "%s mời bạn phỏng vấn vị trí \"%s\" vào lúc %s tại %s.",
                        companyName, job.getTitle(), timeText, app.getInterviewLocation()
                );
            }
            case HIRED -> {
                title = "Chúc mừng! Bạn đã được tuyển dụng";
                content = String.format(
                        "%s đã xác nhận tuyển dụng bạn vào vị trí \"%s\"%s",
                        companyName,
                        job.getTitle(),
                        StringUtils.hasText(feedback) ? ". Ghi chú: " + feedback : "."
                );
            }
            case REJECTED -> {
                title = "Cập nhật kết quả hồ sơ ứng tuyển";
                content = String.format(
                        "%s đã phản hồi về hồ sơ vị trí \"%s\": %s",
                        companyName, job.getTitle(), feedback
                );
            }
            default -> {
                title = "Cập nhật trạng thái hồ sơ";
                content = String.format("Hồ sơ ứng tuyển vị trí \"%s\" vừa được cập nhật.", job.getTitle());
            }
        }

        Notification notification = new Notification();
        notification.setUserId(app.getSeekerId());
        notification.setType("APPLICATION_" + target.name());
        notification.setTitle(title);
        notification.setContent(content);
        notification.setReferenceUrl("/seeker/applications?applicationId=" + app.getId());
        notificationRepository.save(notification);
    }

    private List<ApplicationHistoryItemResponse> loadHistoryResponses(Long applicationId) {
        List<ApplicationHistory> raw = applicationHistoryRepository.findByApplicationIdOrderByCreatedAtAscIdAsc(applicationId);
        return enrichHistories(raw);
    }

    private Map<Long, List<ApplicationHistoryItemResponse>> loadHistoryResponsesBatch(Collection<Long> applicationIds) {
        if (applicationIds == null || applicationIds.isEmpty()) {
            return Collections.emptyMap();
        }
        List<ApplicationHistory> all = applicationHistoryRepository.findByApplicationIdInOrderByCreatedAtAscIdAsc(applicationIds);
        if (all.isEmpty()) {
            return Collections.emptyMap();
        }
        Map<Long, ActorInfo> actorMap = loadActors(all);
        Map<Long, List<ApplicationHistoryItemResponse>> grouped = new HashMap<>();
        for (ApplicationHistory h : all) {
            ActorInfo info = actorMap.get(h.getActorId());
            ApplicationHistoryItemResponse dto = new ApplicationHistoryItemResponse(
                    h.getId(),
                    h.getActorId(),
                    info != null ? info.name() : "Hệ thống",
                    info != null ? info.role() : null,
                    h.getFromStatus(),
                    h.getToStatus(),
                    h.getNote(),
                    h.getCreatedAt()
            );
            grouped.computeIfAbsent(h.getApplicationId(), k -> new java.util.ArrayList<>()).add(dto);
        }
        return grouped;
    }

    private List<ApplicationHistoryItemResponse> enrichHistories(List<ApplicationHistory> raw) {
        if (raw.isEmpty()) {
            return List.of();
        }
        Map<Long, ActorInfo> actorMap = loadActors(raw);
        return raw.stream()
                .map(h -> {
                    ActorInfo info = actorMap.get(h.getActorId());
                    return new ApplicationHistoryItemResponse(
                            h.getId(),
                            h.getActorId(),
                            info != null ? info.name() : "Hệ thống",
                            info != null ? info.role() : null,
                            h.getFromStatus(),
                            h.getToStatus(),
                            h.getNote(),
                            h.getCreatedAt()
                    );
                })
                .toList();
    }

    private Map<Long, ActorInfo> loadActors(List<ApplicationHistory> histories) {
        Set<Long> actorIds = histories.stream()
                .map(ApplicationHistory::getActorId)
                .filter(Objects::nonNull)
                .collect(Collectors.toSet());
        if (actorIds.isEmpty()) {
            return Collections.emptyMap();
        }

        Map<Long, User> users = userRepository.findAllById(actorIds).stream()
                .collect(Collectors.toMap(User::getId, Function.identity()));
        Map<Long, SeekerProfile> seekers = seekerProfileRepository.findAllById(actorIds).stream()
                .collect(Collectors.toMap(SeekerProfile::getUserId, Function.identity()));
        Map<Long, EmployerProfile> employers = employerProfileRepository.findAllById(actorIds).stream()
                .collect(Collectors.toMap(EmployerProfile::getUserId, Function.identity()));

        Map<Long, ActorInfo> result = new HashMap<>();
        for (Long id : actorIds) {
            User u = users.get(id);
            if (u == null) {
                continue;
            }
            String displayName;
            if (u.getRole() == Role.EMPLOYER) {
                EmployerProfile ep = employers.get(id);
                displayName = ep != null && StringUtils.hasText(ep.getCompanyName())
                        ? ep.getCompanyName()
                        : u.getUsername();
            } else if (u.getRole() == Role.SEEKER) {
                SeekerProfile sp = seekers.get(id);
                displayName = sp != null && StringUtils.hasText(sp.getFullName())
                        ? sp.getFullName()
                        : u.getUsername();
            } else {
                displayName = "Quản trị viên";
            }
            result.put(id, new ActorInfo(displayName, u.getRole().name()));
        }
        return result;
    }

    private SeekerApplicationSummaryResponse toSeekerSummary(Application app, Job job, EmployerProfile emp) {
        Map<String, Object> snap = app.getCvSnapshotJson();
        return new SeekerApplicationSummaryResponse(
                app.getId(),
                app.getJobId(),
                job != null ? job.getTitle() : "Tin tuyển dụng không còn tồn tại",
                job != null ? job.getStatus().name() : "DELETED",
                job == null || job.getDeletedAt() != null,
                job != null ? job.getEmployerId() : null,
                emp != null ? emp.getCompanyName() : "Doanh nghiệp",
                emp != null ? emp.getLogoUrl() : null,
                job != null ? job.getLocation() : null,
                job != null ? job.getSalaryMin() : null,
                job != null ? job.getSalaryMax() : null,
                job != null ? job.getDeadline() : null,
                readString(snap, "title"),
                readString(snap, "cvType"),
                app.getStatus().name(),
                app.getEmployerFeedback(),
                app.getInterviewTime(),
                app.getInterviewLocation(),
                app.getCreatedAt(),
                app.getUpdatedAt()
        );
    }

    private SeekerApplicationDetailResponse toSeekerDetail(
            Application app,
            Job job,
            EmployerProfile emp,
            List<ApplicationHistoryItemResponse> histories
    ) {
        Map<String, Object> snap = app.getCvSnapshotJson();
        return new SeekerApplicationDetailResponse(
                app.getId(),
                app.getJobId(),
                job != null ? job.getTitle() : "Tin tuyển dụng không còn tồn tại",
                job != null ? job.getStatus().name() : "DELETED",
                job == null || job.getDeletedAt() != null,
                job != null ? job.getEmployerId() : null,
                emp != null ? emp.getCompanyName() : "Doanh nghiệp",
                emp != null ? emp.getLogoUrl() : null,
                job != null ? job.getLocation() : null,
                job != null ? job.getSalaryMin() : null,
                job != null ? job.getSalaryMax() : null,
                job != null ? job.getDeadline() : null,
                app.getCvId(),
                readString(snap, "title"),
                readString(snap, "cvType"),
                snap,
                app.getCoverLetter(),
                app.getStatus().name(),
                app.getEmployerFeedback(),
                app.getInterviewTime(),
                app.getInterviewLocation(),
                histories,
                app.getCreatedAt(),
                app.getUpdatedAt()
        );
    }

    private EmployerApplicationResponse toEmployerResponse(
            Application app,
            Job job,
            User seekerUser,
            SeekerProfile seekerProfile,
            List<ApplicationHistoryItemResponse> histories
    ) {
        Map<String, Object> snap = app.getCvSnapshotJson();
        Map<String, Object> snapSeeker = readMap(snap, "seeker");

        String seekerName = seekerProfile != null && StringUtils.hasText(seekerProfile.getFullName())
                ? seekerProfile.getFullName()
                : firstNonBlank(readString(snapSeeker, "fullName"), seekerUser != null ? seekerUser.getUsername() : "Ứng viên");
        String seekerEmail = firstNonBlank(
                seekerUser != null ? seekerUser.getEmail() : null,
                readString(snapSeeker, "email")
        );
        String seekerPhone = firstNonBlank(
                seekerUser != null ? seekerUser.getPhone() : null,
                readString(snapSeeker, "phone")
        );
        String seekerAvatarUrl = firstNonBlank(
                seekerProfile != null ? seekerProfile.getAvatarUrl() : null,
                readString(snapSeeker, "avatarUrl")
        );

        return new EmployerApplicationResponse(
                app.getId(),
                app.getJobId(),
                job != null ? job.getTitle() : "Tin tuyển dụng không còn tồn tại",
                job != null ? job.getStatus().name() : "DELETED",
                job == null || job.getDeletedAt() != null,
                app.getSeekerId(),
                seekerName,
                seekerEmail,
                seekerPhone,
                seekerAvatarUrl,
                app.getCvId(),
                readString(snap, "title"),
                readString(snap, "cvType"),
                snap,
                app.getCoverLetter(),
                app.getStatus().name(),
                app.getEmployerFeedback(),
                app.getInterviewTime(),
                app.getInterviewLocation(),
                histories,
                app.getCreatedAt(),
                app.getUpdatedAt()
        );
    }

    private String resolveSeekerDisplayName(Long seekerId, Map<String, Object> snap) {
        SeekerProfile sp = seekerProfileRepository.findById(seekerId).orElse(null);
        if (sp != null && StringUtils.hasText(sp.getFullName())) {
            return sp.getFullName();
        }
        Map<String, Object> snapSeeker = readMap(snap, "seeker");
        String fromSnap = readString(snapSeeker, "fullName");
        if (StringUtils.hasText(fromSnap)) {
            return fromSnap;
        }
        return userRepository.findById(seekerId).map(User::getUsername).orElse("Ứng viên");
    }

    private String readString(Map<String, Object> map, String key) {
        if (map == null || !map.containsKey(key) || map.get(key) == null) {
            return null;
        }
        return String.valueOf(map.get(key));
    }

    @SuppressWarnings("unchecked")
    private Map<String, Object> readMap(Map<String, Object> map, String key) {
        if (map == null) {
            return null;
        }
        Object val = map.get(key);
        if (val instanceof Map<?, ?> m) {
            return (Map<String, Object>) m;
        }
        return null;
    }

    private String firstNonBlank(String... values) {
        for (String v : values) {
            if (StringUtils.hasText(v)) {
                return v;
            }
        }
        return null;
    }

    private record ActorInfo(String name, String role) {
    }
}
