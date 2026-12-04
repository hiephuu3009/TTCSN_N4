package com.jobweb.modules.job.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

/**
 * Query parameters của API tìm kiếm việc làm công khai: từ khóa + 6 tiêu chí lọc + sắp xếp + phân trang.
 */
public record JobSearchRequest(
        @Size(max = 100, message = "Từ khóa tìm kiếm tối đa 100 ký tự.")
        String keyword,

        @Size(max = 120, message = "Địa điểm không hợp lệ.")
        String location,

        @Positive(message = "Ngành nghề không hợp lệ.")
        Long industryId,

        @Size(max = 120, message = "Tên ngành nghề không hợp lệ.")
        String industry,

        @Size(max = 60, message = "Hình thức làm việc không hợp lệ.")
        String workType,

        @Size(max = 60, message = "Kinh nghiệm không hợp lệ.")
        String experienceReq,

        @Pattern(
                regexp = "^(under-10|10-20|20-30|30-50|over-50)?$",
                message = "Khoảng lương không hợp lệ."
        )
        String salaryRange,

        @Size(max = 60, message = "Mức lương tìm kiếm tối đa 60 ký tự.")
        String salaryText,

        @Size(max = 60, message = "Cấp bậc không hợp lệ.")
        String level,

        @Pattern(
                regexp = "^(newest|salary_desc|salary_asc|deadline)?$",
                message = "Tiêu chí sắp xếp không hợp lệ (newest, salary_desc, salary_asc, deadline)."
        )
        String sort,

        @Min(value = 0, message = "Số trang phải lớn hơn hoặc bằng 0.")
        @Max(value = 10000, message = "Số trang vượt quá giới hạn cho phép.")
        Integer page,

        @Min(value = 1, message = "Kích thước trang tối thiểu là 1.")
        @Max(value = 50, message = "Kích thước trang tối đa là 50.")
        Integer size
) {
}
