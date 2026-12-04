package com.jobweb.modules.chatbot.service;

import com.jobweb.modules.job.dto.CategoryOptionsResponse;
import com.jobweb.modules.job.service.PublicJobService;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

@Component
public class CategoryContextCache {

    private static final long TTL_MS = 15 * 60 * 1000L;

    private final PublicJobService publicJobService;
    private volatile CachedCategories cached;

    public CategoryContextCache(PublicJobService publicJobService) {
        this.publicJobService = publicJobService;
    }

    public CategoryOptionsResponse getCategories() {
        long now = Instant.now().toEpochMilli();
        CachedCategories current = cached;
        if (current != null && now < current.expiresAtMs()) {
            return current.options();
        }
        synchronized (this) {
            current = cached;
            if (current != null && now < current.expiresAtMs()) {
                return current.options();
            }
            CategoryOptionsResponse fresh = publicJobService.getFilterCategories();
            cached = new CachedCategories(fresh, now + TTL_MS);
            return fresh;
        }
    }

    public String buildPromptSummary() {
        CategoryOptionsResponse cats = getCategories();
        String industries = joinNames(cats.industries());
        String locations = joinNames(cats.locations());
        String workTypes = joinNames(cats.workTypes());
        return "Industries: [" + industries + "]; Locations: [" + locations + "]; WorkTypes: [" + workTypes + "]";
    }

    public void evict() {
        cached = null;
    }

    private static String joinNames(List<CategoryOptionsResponse.CategoryOption> options) {
        if (options == null || options.isEmpty()) {
            return "";
        }
        return options.stream()
                .map(CategoryOptionsResponse.CategoryOption::name)
                .collect(Collectors.joining(", "));
    }

    private record CachedCategories(CategoryOptionsResponse options, long expiresAtMs) {
    }
}
