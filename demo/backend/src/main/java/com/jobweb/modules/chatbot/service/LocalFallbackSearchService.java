package com.jobweb.modules.chatbot.service;

import com.jobweb.modules.chatbot.dto.ChatAppliedFilters;
import com.jobweb.modules.chatbot.dto.ChatReplyResponse;
import com.jobweb.modules.job.dto.CategoryOptionsResponse;
import com.jobweb.modules.job.dto.JobCardResponse;
import com.jobweb.modules.job.dto.JobSearchRequest;
import com.jobweb.modules.job.service.PublicJobService;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.text.Normalizer;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class LocalFallbackSearchService {

    private static final int FALLBACK_LIMIT = 5;

    private static final Pattern RANGE_SALARY = Pattern.compile("(\\d+(?:[.,]\\d+)?)\\s*(?:[-–~]|đến|den|to)\\s*(\\d+(?:[.,]\\d+)?)\\s*(?:triệu|trieu|tr|củ|cu|m)?", Pattern.CASE_INSENSITIVE);
    private static final Pattern OVER_SALARY = Pattern.compile("(?:trên|tren|từ|tu|over|from|above|>=|>)\\s*(\\d+(?:[.,]\\d+)?)\\s*(?:triệu|trieu|tr|củ|cu|m)?", Pattern.CASE_INSENSITIVE);
    private static final Pattern UNDER_SALARY = Pattern.compile("(?:dưới|duoi|đến|den|under|below|up to|<=|<)\\s*(\\d+(?:[.,]\\d+)?)\\s*(?:triệu|trieu|tr|củ|cu|m)?", Pattern.CASE_INSENSITIVE);
    private static final Pattern SINGLE_SALARY = Pattern.compile("(\\d+(?:[.,]\\d+)?)\\s*(?:triệu|trieu|tr|củ|cu|m\\b)", Pattern.CASE_INSENSITIVE);

    private static final Set<String> STOP_WORDS = Set.of(
            "tim", "viec", "lam", "cong", "giup", "minh", "toi", "cho", "co", "khong",
            "luong", "tai", "o", "khu", "vuc", "muc", "tren", "duoi", "tu", "den", "trieu", "cu", "tr",
            "nganh", "nghe", "vi", "tri", "tuyen", "dung", "moi", "nhat", "nao", "ve", "va", "hoac", "voi",
            "find", "search", "job", "jobs", "work", "for", "me", "in", "at", "with", "salary",
            "over", "under", "above", "below", "from", "to", "million", "vnd", "looking", "want", "please", "the", "a", "an"
    );

    private final PublicJobService publicJobService;
    private final CategoryContextCache categoryContextCache;

    public LocalFallbackSearchService(
            PublicJobService publicJobService,
            CategoryContextCache categoryContextCache
    ) {
        this.publicJobService = publicJobService;
        this.categoryContextCache = categoryContextCache;
    }

    public ChatReplyResponse handleFallback(String sessionId, String rawMessage, Locale locale, long startedAtMs) {
        boolean isEn = locale != null && "en".equalsIgnoreCase(locale.getLanguage());
        String normalized = normalize(rawMessage);
        CategoryOptionsResponse categories = categoryContextCache.getCategories();

        String location = detectLocation(normalized, categories.locations());
        String workType = detectWorkType(normalized, categories.workTypes());
        String industry = detectIndustry(normalized, categories.industries());
        String salaryText = extractSalaryText(rawMessage);
        String keyword = extractKeyword(normalized, location, workType, industry);

        Page<JobCardResponse> page = publicJobService.searchJobs(new JobSearchRequest(
                keyword,
                location,
                null,
                industry,
                workType,
                null,
                null,
                salaryText,
                null,
                "newest",
                0,
                FALLBACK_LIMIT
        ));

        if (page.isEmpty() && StringUtils.hasText(keyword)
                && (location != null || workType != null || industry != null || salaryText != null)) {
            page = publicJobService.searchJobs(new JobSearchRequest(
                    keyword,
                    location,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    "newest",
                    0,
                    FALLBACK_LIMIT
            ));
        }

        List<JobCardResponse> jobs = page.getContent();
        ChatAppliedFilters applied = new ChatAppliedFilters(
                keyword,
                location,
                industry,
                workType,
                null,
                salaryText,
                "newest",
                page.getTotalElements()
        );

        String reply;
        if (!jobs.isEmpty()) {
            reply = isEn
                    ? String.format(
                    "I found %d matching open position(s) using quick search mode. Click any job card below to view full details or apply.",
                    page.getTotalElements()
            )
                    : String.format(
                    "Mình tìm thấy %d tin tuyển dụng phù hợp theo chế độ tra cứu nhanh. Bạn có thể bấm trực tiếp vào thẻ việc làm bên dưới để xem chi tiết hoặc ứng tuyển.",
                    page.getTotalElements()
            );
        } else {
            reply = isEn
                    ? "I couldn't find an exact open position matching those criteria right now. Try broadening the location, salary range, or keyword."
                    : "Hiện chưa có tin tuyển dụng đang mở khớp hoàn toàn với tiêu chí này. Bạn thử mở rộng địa điểm, mức lương hoặc từ khóa khác nhé.";
        }

        long latencyMs = Math.max(1L, System.currentTimeMillis() - startedAtMs);
        return new ChatReplyResponse(
                sessionId,
                reply,
                "local-fallback",
                true,
                latencyMs,
                jobs,
                applied,
                defaultSuggestions(isEn)
        );
    }

    private String detectLocation(String normalized, List<CategoryOptionsResponse.CategoryOption> locations) {
        if (normalized.contains("hcm") || normalized.contains("sai gon") || normalized.contains("saigon")
                || normalized.contains("ho chi minh")) {
            return "TP. Hồ Chí Minh";
        }
        if (normalized.contains("ha noi") || normalized.contains("hanoi") || normalized.matches(".*\\bhn\\b.*")) {
            return "Hà Nội";
        }
        if (normalized.contains("da nang") || normalized.contains("danang") || normalized.matches(".*\\bdn\\b.*")) {
            return "Đà Nẵng";
        }
        if (normalized.contains("remote") || normalized.contains("tu xa")) {
            return "Làm việc từ xa";
        }
        if (locations != null) {
            for (CategoryOptionsResponse.CategoryOption loc : locations) {
                if (normalized.contains(normalize(loc.name()))) {
                    return loc.name();
                }
            }
        }
        return null;
    }

    private String detectWorkType(String normalized, List<CategoryOptionsResponse.CategoryOption> workTypes) {
        if (normalized.contains("hybrid")) {
            return "Hybrid";
        }
        if (normalized.contains("thuc tap") || normalized.contains("intern")) {
            return "Thực tập";
        }
        if (normalized.contains("ban thoi gian") || normalized.contains("part time") || normalized.contains("part-time")) {
            return "Bán thời gian";
        }
        if (normalized.contains("toan thoi gian") || normalized.contains("full time") || normalized.contains("full-time")) {
            return "Toàn thời gian";
        }
        if (workTypes != null) {
            for (CategoryOptionsResponse.CategoryOption wt : workTypes) {
                if (normalized.contains(normalize(wt.name()))) {
                    return wt.name();
                }
            }
        }
        return null;
    }

    private String detectIndustry(String normalized, List<CategoryOptionsResponse.CategoryOption> industries) {
        if (industries != null) {
            for (CategoryOptionsResponse.CategoryOption ind : industries) {
                if (normalized.contains(normalize(ind.name()))) {
                    return ind.name();
                }
            }
        }
        if (normalized.contains("tai chinh") || normalized.contains("ngan hang") || normalized.contains("finance")) {
            return "Tài chính - Ngân hàng";
        }
        if (normalized.contains("thiet ke") || normalized.contains("design")) {
            return "Thiết kế & Sản phẩm";
        }
        if (normalized.contains("marketing") || normalized.contains("truyen thong")) {
            return "Marketing & Truyền thông";
        }
        if (normalized.contains("cong nghe thong tin") || normalized.matches(".*\\bit\\b.*") || normalized.contains("cntt")) {
            return "Công nghệ thông tin";
        }
        return null;
    }

    private String extractSalaryText(String raw) {
        if (!StringUtils.hasText(raw)) {
            return null;
        }
        Matcher m = RANGE_SALARY.matcher(raw);
        if (m.find()) {
            return m.group(1) + " - " + m.group(2);
        }
        m = OVER_SALARY.matcher(raw);
        if (m.find()) {
            return "trên " + m.group(1);
        }
        m = UNDER_SALARY.matcher(raw);
        if (m.find()) {
            return "dưới " + m.group(1);
        }
        m = SINGLE_SALARY.matcher(raw);
        if (m.find()) {
            return "từ " + m.group(1);
        }
        return null;
    }

    private String extractKeyword(String normalized, String location, String workType, String industry) {
        String cleaned = normalized;
        if (location != null) {
            cleaned = cleaned.replace(normalize(location), " ");
        }
        if (workType != null) {
            cleaned = cleaned.replace(normalize(workType), " ");
        }
        if (industry != null) {
            cleaned = cleaned.replace(normalize(industry), " ");
        }
        cleaned = cleaned
                .replaceAll("\\b(ha noi|hanoi|hn|hcm|tp ho chi minh|ho chi minh|sai gon|da nang|danang|remote|hybrid|intern|full time|part time)\\b", " ")
                .replaceAll("\\d+(?:[.,]\\d+)?", " ")
                .replaceAll("[^a-z0-9#+\\s]", " ");

        List<String> tokens = new ArrayList<>();
        for (String token : cleaned.trim().split("\\s+")) {
            if (token.length() >= 2 && !STOP_WORDS.contains(token)) {
                tokens.add(token);
            }
            if (tokens.size() >= 4) {
                break;
            }
        }
        return tokens.isEmpty() ? null : String.join(" ", tokens);
    }

    private static String normalize(String input) {
        if (input == null) {
            return "";
        }
        String decomposed = Normalizer.normalize(input, Normalizer.Form.NFD)
                .replaceAll("\\p{M}+", "")
                .replace('đ', 'd')
                .replace('Đ', 'D');
        return decomposed.toLowerCase(Locale.ROOT).trim();
    }

    private static List<String> defaultSuggestions(boolean isEn) {
        if (isEn) {
            return List.of(
                    "Java or Backend jobs in Hanoi above 25M",
                    "Remote or Hybrid jobs currently open",
                    "How many open positions are on JobWeb right now?"
            );
        }
        return List.of(
                "Tìm việc Java hoặc Backend tại Hà Nội lương trên 25 triệu",
                "Việc làm Hybrid hoặc làm việc từ xa đang tuyển",
                "Hiện có bao nhiêu vị trí đang tuyển trên JobWeb?"
        );
    }
}
