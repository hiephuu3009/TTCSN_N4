package com.jobweb.modules.admin.service;

import com.jobweb.common.PageMeta;
import com.jobweb.modules.admin.dto.AuditLogResponse;
import com.jobweb.modules.admin.entity.AuditLog;
import com.jobweb.modules.admin.repository.AuditLogRepository;
import com.jobweb.modules.user.entity.User;
import com.jobweb.modules.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.Collections;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class AdminAuditLogService {

    private final AuditLogRepository auditLogRepository;
    private final UserRepository userRepository;

    public AdminAuditLogService(AuditLogRepository auditLogRepository, UserRepository userRepository) {
        this.auditLogRepository = auditLogRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public AuditLogPageResult searchLogs(String keyword, String targetType, int page, int size) {
        int safePage = Math.max(0, page);
        int safeSize = Math.max(1, Math.min(size, 100));
        String kw = StringUtils.hasText(keyword) ? keyword.trim().toLowerCase(Locale.ROOT) : null;
        String type = StringUtils.hasText(targetType) ? targetType.trim().toUpperCase(Locale.ROOT) : null;

        List<AuditLog> all = auditLogRepository.findAllByOrderByCreatedAtDescIdDesc();
        Set<Long> actorIds = all.stream().map(AuditLog::getActorId).filter(Objects::nonNull).collect(Collectors.toSet());
        Map<Long, User> userMap = actorIds.isEmpty()
                ? Collections.emptyMap()
                : userRepository.findAllById(actorIds).stream()
                .collect(Collectors.toMap(User::getId, Function.identity()));

        List<AuditLogResponse> filtered = all.stream()
                .filter(l -> type == null || type.equalsIgnoreCase(l.getTargetType()))
                .map(l -> {
                    User actor = l.getActorId() != null ? userMap.get(l.getActorId()) : null;
                    return new AuditLogResponse(
                            l.getId(),
                            l.getActorId(),
                            actor != null ? actor.getUsername() : "system",
                            actor != null ? actor.getEmail() : "Hệ thống",
                            l.getAction(),
                            l.getTargetType(),
                            l.getTargetId(),
                            l.getReason(),
                            l.getIpAddress(),
                            l.getCreatedAt()
                    );
                })
                .filter(dto -> kw == null || matches(dto, kw))
                .toList();

        long total = filtered.size();
        int totalPages = total == 0 ? 0 : (int) Math.ceil((double) total / safeSize);
        int fromIdx = Math.min(safePage * safeSize, filtered.size());
        int toIdx = Math.min(fromIdx + safeSize, filtered.size());
        List<AuditLogResponse> slice = filtered.subList(fromIdx, toIdx);

        PageMeta meta = new PageMeta(
                safePage,
                safeSize,
                total,
                totalPages,
                safePage + 1 < totalPages,
                safePage > 0 && totalPages > 0
        );
        return new AuditLogPageResult(slice, meta);
    }

    private boolean matches(AuditLogResponse dto, String kw) {
        return contains(dto.action(), kw)
                || contains(dto.targetType(), kw)
                || contains(dto.reason(), kw)
                || contains(dto.actorUsername(), kw)
                || contains(dto.actorName(), kw)
                || contains(dto.ipAddress(), kw)
                || (dto.targetId() != null && String.valueOf(dto.targetId()).contains(kw));
    }

    private boolean contains(String val, String kw) {
        return val != null && val.toLowerCase(Locale.ROOT).contains(kw);
    }

    public record AuditLogPageResult(List<AuditLogResponse> items, PageMeta meta) {
    }
}
