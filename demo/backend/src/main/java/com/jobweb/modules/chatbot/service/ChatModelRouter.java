package com.jobweb.modules.chatbot.service;

import com.jobweb.modules.chatbot.config.GeminiProperties;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import java.text.Normalizer;
import java.util.List;
import java.util.Locale;

@Component
public class ChatModelRouter {

    private static final List<String> REASONING_TRIGGERS = List.of(
            "so sanh",
            "compare",
            "danh gia cv",
            "sua cv",
            "cai thien cv",
            "review cv",
            "improve my cv",
            "phu hop voi cv",
            "match my cv",
            "matching my cv",
            "cover letter",
            "thu ung tuyen",
            "thu gioi thieu",
            "phan tich chi tiet",
            "detailed analysis",
            "lo trinh nghe nghiep",
            "career roadmap"
    );

    private final GeminiProperties properties;

    public ChatModelRouter(GeminiProperties properties) {
        this.properties = properties;
    }

    /**
     * Route fast search/lookup queries to primary Flash-Lite model,
     * and escalate complex multi-step comparison/CV analysis queries to Reasoning Flash model.
     */
    public String selectModel(String rawMessage) {
        String primary = properties.getPrimaryModel();
        String reasoning = properties.getReasoningModel();
        if (!StringUtils.hasText(reasoning) || !StringUtils.hasText(rawMessage)) {
            return primary;
        }
        String normalized = normalize(rawMessage);
        for (String trigger : REASONING_TRIGGERS) {
            if (normalized.contains(trigger)) {
                return reasoning;
            }
        }
        return primary;
    }

    private static String normalize(String input) {
        return Normalizer.normalize(input, Normalizer.Form.NFD)
                .replaceAll("\\p{M}+", "")
                .replace('đ', 'd')
                .replace('Đ', 'D')
                .toLowerCase(Locale.ROOT)
                .trim();
    }
}
