package com.jobweb.modules.job.repository;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Tiêu chí tìm kiếm đã được chuẩn hóa ở tầng Service trước khi đẩy xuống truy vấn.
 */
public record JobSearchCriteria(
        String keyword,
        String location,
        Long industryId,
        String industry,
        String workType,
        String experienceReq,
        String level,
        BigDecimal salaryFrom,
        BigDecimal salaryTo,
        JobSort sort,
        int page,
        int size,
        LocalDate today
) {

    public enum JobSort {
        NEWEST("newest", "j.NgayDang DESC, j.MaTin DESC"),
        SALARY_DESC("salary_desc", "j.LuongToiDa DESC, j.MaTin DESC"),
        SALARY_ASC("salary_asc", "j.LuongToiThieu ASC, j.MaTin DESC"),
        DEADLINE("deadline", "j.HanNopHoSo ASC, j.MaTin DESC");

        private final String code;
        private final String orderBy;

        JobSort(String code, String orderBy) {
            this.code = code;
            this.orderBy = orderBy;
        }

        public String code() {
            return code;
        }

        public String orderBy() {
            return orderBy;
        }

        public static JobSort fromCode(String code) {
            if (code == null || code.isBlank()) {
                return NEWEST;
            }
            for (JobSort s : values()) {
                if (s.code.equalsIgnoreCase(code.trim())) {
                    return s;
                }
            }
            return null;
        }
    }
}
