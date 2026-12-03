package com.jobweb.modules.admin.service;

import com.jobweb.common.AppException;
import com.jobweb.modules.admin.dto.AdminCategoryResponse;
import com.jobweb.modules.admin.dto.SaveCategoryRequest;
import com.jobweb.modules.user.entity.Category;
import com.jobweb.modules.user.repository.CategoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.text.Normalizer;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

@Service
public class AdminCategoryService {

    private static final Set<String> ALLOWED_TYPES = Set.of("INDUSTRY", "LOCATION", "WORK_TYPE", "LEVEL");

    private final CategoryRepository categoryRepository;
    private final AuditLogService auditLogService;

    public AdminCategoryService(CategoryRepository categoryRepository, AuditLogService auditLogService) {
        this.categoryRepository = categoryRepository;
        this.auditLogService = auditLogService;
    }

    @Transactional(readOnly = true)
    public List<AdminCategoryResponse> listCategories(String typeFilter, String keyword) {
        String normalizedType = null;
        if (StringUtils.hasText(typeFilter)) {
            normalizedType = validateType(typeFilter);
        }
        String kw = StringUtils.hasText(keyword) ? keyword.trim().toLowerCase(Locale.ROOT) : null;

        List<Category> items = normalizedType == null
                ? categoryRepository.findAllByOrderByTypeAscNameAsc()
                : categoryRepository.findByTypeOrderByNameAsc(normalizedType);

        return items.stream()
                .filter(c -> kw == null
                        || c.getName().toLowerCase(Locale.ROOT).contains(kw)
                        || c.getSlug().toLowerCase(Locale.ROOT).contains(kw))
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public AdminCategoryResponse createCategory(Long adminId, SaveCategoryRequest request, String clientIp) {
        String type = validateType(request.type());
        String name = request.name().trim();
        String slug = resolveSlug(request.slug(), type, name);

        if (categoryRepository.existsBySlugIgnoreCase(slug)) {
            throw AppException.conflict("Slug danh mục đã tồn tại trong hệ thống.");
        }

        Category category = new Category();
        category.setType(type);
        category.setName(name);
        category.setSlug(slug);
        category.setActive(request.active() == null || request.active());

        Category saved = categoryRepository.save(category);
        auditLogService.record(
                adminId,
                "ADMIN_CREATE_CATEGORY",
                "CATEGORY",
                saved.getId(),
                String.format("Thêm danh mục [%s] %s (%s)", type, name, slug),
                clientIp
        );

        return toResponse(saved);
    }

    @Transactional
    public AdminCategoryResponse updateCategory(Long adminId, Long id, SaveCategoryRequest request, String clientIp) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy danh mục."));

        String type = validateType(request.type());
        String name = request.name().trim();
        String slug = resolveSlug(request.slug(), type, name);

        if (categoryRepository.existsBySlugIgnoreCaseAndIdNot(slug, id)) {
            throw AppException.conflict("Slug danh mục đã tồn tại trong hệ thống.");
        }

        category.setType(type);
        category.setName(name);
        category.setSlug(slug);
        if (request.active() != null) {
            category.setActive(request.active());
        }

        Category saved = categoryRepository.save(category);
        auditLogService.record(
                adminId,
                "ADMIN_UPDATE_CATEGORY",
                "CATEGORY",
                saved.getId(),
                String.format("Cập nhật danh mục [%s] %s (active=%s)", type, name, saved.isActive()),
                clientIp
        );

        return toResponse(saved);
    }

    @Transactional
    public void deleteCategory(Long adminId, Long id, String clientIp) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy danh mục."));

        String summary = String.format("Xóa danh mục [%s] %s (%s)", category.getType(), category.getName(), category.getSlug());
        categoryRepository.delete(category);

        auditLogService.record(
                adminId,
                "ADMIN_DELETE_CATEGORY",
                "CATEGORY",
                id,
                summary,
                clientIp
        );
    }

    private String validateType(String raw) {
        String normalized = raw.trim().toUpperCase(Locale.ROOT);
        if (!ALLOWED_TYPES.contains(normalized)) {
            throw AppException.badRequest(
                    "Nhóm danh mục không hợp lệ.",
                    Map.of("type", "Chỉ chấp nhận INDUSTRY, LOCATION, WORK_TYPE hoặc LEVEL.")
            );
        }
        return normalized;
    }

    private String resolveSlug(String rawSlug, String type, String name) {
        String source = StringUtils.hasText(rawSlug) ? rawSlug.trim() : (type.toLowerCase(Locale.ROOT) + "-" + name);
        String noDiacritics = Normalizer.normalize(source, Normalizer.Form.NFD)
                .replaceAll("\\p{InCombiningDiacriticalMarks}+", "")
                .replace('đ', 'd')
                .replace('Đ', 'd');
        String slug = noDiacritics.toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("^-+|-+$", "");
        if (slug.isEmpty()) {
            slug = type.toLowerCase(Locale.ROOT) + "-" + System.currentTimeMillis();
        }
        return slug.length() > 140 ? slug.substring(0, 140) : slug;
    }

    private AdminCategoryResponse toResponse(Category c) {
        return new AdminCategoryResponse(
                c.getId(),
                c.getType(),
                c.getName(),
                c.getSlug(),
                c.isActive(),
                c.getCreatedAt()
        );
    }
}
