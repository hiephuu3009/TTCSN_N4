package com.jobweb.modules.job.repository;

import com.jobweb.modules.job.entity.Job;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.Query;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Repository;
import org.springframework.util.StringUtils;

import javax.sql.DataSource;
import java.sql.Connection;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/**
 * Public Job Search Engine.
 * <ul>
 *     <li>MySQL 8: sử dụng FULLTEXT index {@code idx_jobs_fulltext(title, description, requirements)} ở BOOLEAN MODE,
 *     kết hợp LIKE trên tiêu đề / tên công ty để bắt các từ khóa ngắn (&lt; innodb_ft_min_token_size).</li>
 *     <li>CSDL khác (H2 trong Integration Test): fallback LIKE không phân biệt hoa thường.</li>
 * </ul>
 * Mọi giá trị người dùng đều được bind qua tham số (chống SQL Injection); chỉ mệnh đề ORDER BY lấy từ enum whitelist.
 */
@Repository
public class JobSearchRepository {

    private static final Logger log = LoggerFactory.getLogger(JobSearchRepository.class);
    private static final int MIN_FT_TOKEN = 3;
    private static final int MAX_FT_TOKENS = 8;

    @PersistenceContext
    private EntityManager entityManager;

    private final boolean fullTextSupported;

    public JobSearchRepository(DataSource dataSource) {
        this.fullTextSupported = detectMySql(dataSource);
    }

    private static boolean detectMySql(DataSource dataSource) {
        try (Connection conn = dataSource.getConnection()) {
            String product = conn.getMetaData().getDatabaseProductName();
            return product != null && product.toLowerCase(Locale.ROOT).contains("mysql");
        } catch (Exception ex) {
            log.warn("Không xác định được loại CSDL, dùng LIKE fallback cho tìm kiếm việc làm: {}", ex.getMessage());
            return false;
        }
    }

    public boolean isFullTextSupported() {
        return fullTextSupported;
    }

    @SuppressWarnings("unchecked")
    public Page<Job> search(JobSearchCriteria c) {
        Map<String, Object> params = new LinkedHashMap<>();
        StringBuilder where = new StringBuilder("""
                 FROM TINTUYENDUNG j
                 JOIN NGUOIDUNG u ON u.MaNguoiDung = j.MaNhaTuyenDung
                 LEFT JOIN NHATUYENDUNG ep ON ep.MaNhaTuyenDung = j.MaNhaTuyenDung
                 LEFT JOIN DANHMUC c_ind ON c_ind.MaDanhMuc = j.MaNganhNghe
                 WHERE j.TrangThai = 'APPROVED'
                   AND j.NgayXoa IS NULL
                   AND j.HanNopHoSo >= :today
                   AND u.TrangThai = 'ACTIVE'
                   AND u.NgayXoa IS NULL
                """);
        params.put("today", c.today());

        if (StringUtils.hasText(c.keyword())) {
            appendKeyword(where, params, c.keyword());
        }
        if (StringUtils.hasText(c.location())) {
            where.append(" AND LOWER(j.DiaDiem) LIKE :location ESCAPE '!'");
            params.put("location", "%" + escapeLike(c.location().trim().toLowerCase(Locale.ROOT)) + "%");
        }
        if (c.industryId() != null) {
            where.append(" AND j.MaNganhNghe = :industryId");
            params.put("industryId", c.industryId());
        }
        if (StringUtils.hasText(c.industry())) {
            where.append(" AND LOWER(c_ind.TenDanhMuc) LIKE :industryLike ESCAPE '!'");
            params.put("industryLike", "%" + escapeLike(c.industry().trim().toLowerCase(Locale.ROOT)) + "%");
        }
        if (StringUtils.hasText(c.workType())) {
            where.append(" AND LOWER(j.LoaiHinh) LIKE :workType ESCAPE '!'");
            params.put("workType", "%" + escapeLike(c.workType().trim().toLowerCase(Locale.ROOT)) + "%");
        }
        if (StringUtils.hasText(c.experienceReq())) {
            where.append(" AND LOWER(j.KinhNghiem) LIKE :experienceReq ESCAPE '!'");
            params.put("experienceReq", "%" + escapeLike(c.experienceReq().trim().toLowerCase(Locale.ROOT)) + "%");
        }
        if (StringUtils.hasText(c.level())) {
            where.append(" AND j.CapBac = :level");
            params.put("level", c.level());
        }
        // Khoảng lương giao nhau: [salary_min, salary_max] ∩ [from, to] ≠ ∅
        // Riêng "under-10" (salaryFrom == null) dùng < để không lấy nhầm mức khởi điểm đúng 10 triệu.
        if (c.salaryFrom() != null) {
            where.append(" AND j.LuongToiDa >= :salaryFrom");
            params.put("salaryFrom", c.salaryFrom());
        }
        if (c.salaryTo() != null) {
            if (c.salaryFrom() == null) {
                where.append(" AND j.LuongToiThieu < :salaryTo");
            } else {
                where.append(" AND j.LuongToiThieu <= :salaryTo");
            }
            params.put("salaryTo", c.salaryTo());
        }

        Query countQuery = entityManager.createNativeQuery("SELECT COUNT(*)" + where);
        params.forEach(countQuery::setParameter);
        long total = ((Number) countQuery.getSingleResult()).longValue();

        PageRequest pageable = PageRequest.of(c.page(), c.size());
        if (total == 0 || (long) c.page() * c.size() >= total) {
            return new PageImpl<>(List.of(), pageable, total);
        }

        String orderBy = "CASE WHEN j.SoLuongDaTuyen >= j.SoLuongTuyen THEN 1 ELSE 0 END ASC, " + c.sort().orderBy();
        Query dataQuery = entityManager.createNativeQuery("SELECT j.*" + where + " ORDER BY " + orderBy, Job.class);
        params.forEach(dataQuery::setParameter);
        dataQuery.setFirstResult(c.page() * c.size());
        dataQuery.setMaxResults(c.size());
        List<Job> rows = dataQuery.getResultList();
        return new PageImpl<>(rows, pageable, total);
    }

    private void appendKeyword(StringBuilder where, Map<String, Object> params, String rawKeyword) {
        String keyword = rawKeyword.trim();
        String likeValue = "%" + escapeLike(keyword) + "%";

        if (fullTextSupported) {
            String booleanQuery = buildBooleanQuery(keyword);
            where.append(" AND (");
            if (booleanQuery != null) {
                where.append("MATCH(j.TieuDe, j.NoiDung, j.YeuCau) AGAINST (:ftQuery IN BOOLEAN MODE) OR ");
                params.put("ftQuery", booleanQuery);
            }
            where.append("j.TieuDe LIKE :kwLike ESCAPE '!' OR ep.TenCongTy LIKE :kwLike ESCAPE '!')");
            params.put("kwLike", likeValue);
        } else {
            where.append("""
                     AND (LOWER(j.TieuDe) LIKE :kwLike ESCAPE '!'
                          OR LOWER(j.NoiDung) LIKE :kwLike ESCAPE '!'
                          OR LOWER(j.YeuCau) LIKE :kwLike ESCAPE '!'
                          OR LOWER(ep.TenCongTy) LIKE :kwLike ESCAPE '!')
                    """);
            params.put("kwLike", likeValue.toLowerCase(Locale.ROOT));
        }
    }

    /**
     * Build MySQL BOOLEAN MODE expression: mọi từ (độ dài ≥ 3) đều bắt buộc xuất hiện, hỗ trợ tiền tố (*).
     * Các ký tự toán tử của BOOLEAN MODE bị loại bỏ để chống injection cú pháp full-text.
     */
    static String buildBooleanQuery(String keyword) {
        List<String> tokens = new ArrayList<>();
        for (String token : keyword.split("[^\\p{L}\\p{N}]+")) {
            if (token.codePointCount(0, token.length()) >= MIN_FT_TOKEN) {
                tokens.add("+" + token + "*");
            }
            if (tokens.size() >= MAX_FT_TOKENS) {
                break;
            }
        }
        return tokens.isEmpty() ? null : String.join(" ", tokens);
    }

    static String escapeLike(String value) {
        return value.replace("!", "!!").replace("%", "!%").replace("_", "!_");
    }
}
