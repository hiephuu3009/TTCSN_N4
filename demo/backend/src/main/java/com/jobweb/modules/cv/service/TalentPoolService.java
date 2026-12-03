package com.jobweb.modules.cv.service;

import com.jobweb.common.AppException;
import com.jobweb.modules.cv.dto.CvContent;
import com.jobweb.modules.cv.dto.TalentCvResponse;
import com.jobweb.modules.cv.entity.Cv;
import com.jobweb.modules.cv.entity.CvType;
import com.jobweb.modules.cv.repository.CvRepository;
import com.jobweb.modules.user.entity.SeekerProfile;
import com.jobweb.modules.user.entity.User;
import com.jobweb.modules.user.repository.SeekerProfileRepository;
import com.jobweb.modules.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class TalentPoolService {

    private final CvRepository cvRepository;
    private final UserRepository userRepository;
    private final SeekerProfileRepository seekerProfileRepository;

    public TalentPoolService(
            CvRepository cvRepository,
            UserRepository userRepository,
            SeekerProfileRepository seekerProfileRepository
    ) {
        this.cvRepository = cvRepository;
        this.userRepository = userRepository;
        this.seekerProfileRepository = seekerProfileRepository;
    }

    @Transactional(readOnly = true)
    public List<TalentCvResponse> searchPublicTalents(String keyword, String cvTypeFilter) {
        CvType parsedType = parseCvType(cvTypeFilter);
        String kw = StringUtils.hasText(keyword) ? keyword.trim().toLowerCase(Locale.ROOT) : null;

        List<Cv> publicCvs = cvRepository.findPublicTalents();
        if (publicCvs.isEmpty()) {
            return List.of();
        }

        Set<Long> seekerIds = publicCvs.stream().map(Cv::getSeekerId).collect(Collectors.toSet());
        Map<Long, User> userMap = userRepository.findAllById(seekerIds).stream()
                .collect(Collectors.toMap(User::getId, Function.identity()));
        Map<Long, SeekerProfile> profileMap = seekerProfileRepository.findAllById(seekerIds).stream()
                .collect(Collectors.toMap(SeekerProfile::getUserId, Function.identity()));

        return publicCvs.stream()
                .filter(cv -> parsedType == null || cv.getCvType() == parsedType)
                .map(cv -> toResponse(cv, userMap.get(cv.getSeekerId()), profileMap.get(cv.getSeekerId())))
                .filter(item -> kw == null || matchesKeyword(item, kw))
                .toList();
    }

    private CvType parseCvType(String raw) {
        if (!StringUtils.hasText(raw)) {
            return null;
        }
        try {
            return CvType.valueOf(raw.trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException ex) {
            throw AppException.badRequest(
                    "Loại CV lọc không hợp lệ.",
                    Map.of("cvType", "Chỉ chấp nhận ONLINE hoặc UPLOAD.")
            );
        }
    }

    private TalentCvResponse toResponse(Cv cv, User user, SeekerProfile profile) {
        String seekerName = profile != null && StringUtils.hasText(profile.getFullName())
                ? profile.getFullName()
                : (user != null ? user.getUsername() : "Ứng viên");
        return new TalentCvResponse(
                cv.getId(),
                cv.getSeekerId(),
                seekerName,
                user != null ? user.getEmail() : null,
                user != null ? user.getPhone() : null,
                profile != null ? profile.getAddress() : null,
                profile != null ? profile.getAvatarUrl() : null,
                cv.getTitle(),
                cv.getCvType().name(),
                cv.getTemplateCode(),
                cv.getContentJson(),
                cv.getFileUrl(),
                cv.getFileName(),
                cv.getUpdatedAt()
        );
    }

    private boolean matchesKeyword(TalentCvResponse item, String kw) {
        if (contains(item.title(), kw)
                || contains(item.seekerName(), kw)
                || contains(item.seekerAddress(), kw)
                || contains(item.fileName(), kw)) {
            return true;
        }
        CvContent content = item.content();
        if (content == null) {
            return false;
        }
        if (contains(content.fullName(), kw)
                || contains(content.headline(), kw)
                || contains(content.address(), kw)
                || contains(content.objective(), kw)) {
            return true;
        }
        if (content.skills() != null && content.skills().stream().anyMatch(s -> s != null && contains(s.name(), kw))) {
            return true;
        }
        if (content.experience() != null && content.experience().stream()
                .anyMatch(e -> e != null && (contains(e.company(), kw) || contains(e.role(), kw) || contains(e.summary(), kw)))) {
            return true;
        }
        if (content.education() != null && content.education().stream()
                .anyMatch(ed -> ed != null && (contains(ed.school(), kw) || contains(ed.major(), kw)))) {
            return true;
        }
        return false;
    }

    private boolean contains(String value, String kw) {
        return value != null && value.toLowerCase(Locale.ROOT).contains(kw);
    }
}
