package com.jobweb.modules.admin.service;

import com.jobweb.modules.admin.entity.AuditLog;
import com.jobweb.modules.admin.repository.AuditLogRepository;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

@Service
public class AuditLogService {

    private final AuditLogRepository auditLogRepository;

    public AuditLogService(AuditLogRepository auditLogRepository) {
        this.auditLogRepository = auditLogRepository;
    }

    @Transactional
    public AuditLog record(
            Long actorId,
            String action,
            String targetType,
            Long targetId,
            String reason,
            String ipAddress
    ) {
        AuditLog log = new AuditLog();
        log.setActorId(actorId);
        log.setAction(action);
        log.setTargetType(targetType);
        log.setTargetId(targetId);
        log.setReason(StringUtils.hasText(reason) ? reason.trim() : null);
        log.setIpAddress(truncate(ipAddress, 64));
        return auditLogRepository.save(log);
    }

    public static String extractClientIp(HttpServletRequest request) {
        if (request == null) {
            return null;
        }
        String forwarded = request.getHeader("X-Forwarded-For");
        if (StringUtils.hasText(forwarded)) {
            int comma = forwarded.indexOf(',');
            String first = comma > 0 ? forwarded.substring(0, comma) : forwarded;
            if (StringUtils.hasText(first)) {
                return first.trim();
            }
        }
        return request.getRemoteAddr();
    }

    private String truncate(String val, int max) {
        if (!StringUtils.hasText(val)) {
            return null;
        }
        String trimmed = val.trim();
        return trimmed.length() > max ? trimmed.substring(0, max) : trimmed;
    }
}
