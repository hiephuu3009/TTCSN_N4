package com.jobweb.modules.job.dto;

import java.util.List;

/**
 * Dữ liệu đổ vào 6 bộ lọc của Cổng tìm kiếm việc làm.
 */
public record CategoryOptionsResponse(
        List<CategoryOption> industries,
        List<CategoryOption> locations,
        List<CategoryOption> workTypes,
        List<CategoryOption> levels,
        List<String> experiences,
        List<SalaryRangeOption> salaryRanges
) {

    public record CategoryOption(Long id, String name, String slug) {
    }

    public record SalaryRangeOption(String code, String label) {
    }
}
