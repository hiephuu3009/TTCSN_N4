package com.jobweb.modules.chatbot.service;

import com.jobweb.common.AppException;
import com.jobweb.modules.chatbot.config.GeminiProperties;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.time.Instant;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Locale;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class ChatRateLimiter {

    private static final long ONE_MINUTE_MS = 60_000L;
    private static final long ONE_HOUR_MS = 3_600_000L;

    private final GeminiProperties properties;
    private final ConcurrentHashMap<String, Deque<Long>> buckets = new ConcurrentHashMap<>();

    public ChatRateLimiter(GeminiProperties properties) {
        this.properties = properties;
    }

    public void checkAndConsume(Long userId, String clientIp, Locale locale) {
        boolean authenticated = userId != null;
        String key = authenticated
                ? "user:" + userId
                : "ip:" + (StringUtils.hasText(clientIp) ? clientIp.trim() : "unknown");

        GeminiProperties.RateLimit limits = properties.getRateLimit();
        int maxPerMin = authenticated ? limits.getUserPerMinute() : limits.getGuestPerMinute();
        int maxPerHour = authenticated ? limits.getUserPerHour() : limits.getGuestPerHour();

        long now = Instant.now().toEpochMilli();
        Deque<Long> timestamps = buckets.computeIfAbsent(key, k -> new ArrayDeque<>());

        synchronized (timestamps) {
            while (!timestamps.isEmpty() && now - timestamps.peekFirst() > ONE_HOUR_MS) {
                timestamps.pollFirst();
            }

            long lastMinuteCount = 0;
            for (Long ts : timestamps) {
                if (now - ts <= ONE_MINUTE_MS) {
                    lastMinuteCount++;
                }
            }

            if (lastMinuteCount >= maxPerMin || timestamps.size() >= maxPerHour) {
                boolean isEn = locale != null && "en".equalsIgnoreCase(locale.getLanguage());
                throw AppException.tooManyRequests(
                        isEn
                                ? "You are sending messages too quickly. Please wait a moment and try again."
                                : "Bạn đang gửi yêu cầu quá nhanh. Vui lòng đợi một lát rồi thử lại."
                );
            }

            timestamps.addLast(now);
        }
    }

    public void reset() {
        buckets.clear();
    }
}
