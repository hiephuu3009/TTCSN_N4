package com.jobweb.modules.job.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.LocalDate;

public record SaveEmployerJobRequest(
        @NotBlank(message = "Vui lòng nhập tiêu đề tin tuyển dụng.")
        @Size(max = 200, message = "Tiêu đề tối đa 200 ký tự.")
        String title,

        Long industryId,

        @NotBlank(message = "Vui lòng chọn hoặc nhập địa điểm làm việc.")
        @Size(max = 120, message = "Địa điểm tối đa 120 ký tự.")
        String location,

        @NotBlank(message = "Vui lòng chọn hình thức làm việc.")
        @Size(max = 60, message = "Hình thức làm việc tối đa 60 ký tự.")
        String workType,

        @NotBlank(message = "Vui lòng chọn cấp bậc.")
        @Size(max = 60, message = "Cấp bậc tối đa 60 ký tự.")
        String level,

        @Size(max = 60, message = "Yêu cầu kinh nghiệm tối đa 60 ký tự.")
        String experienceReq,

        @NotNull(message = "Vui lòng nhập số lượng tuyển.")
        @Min(value = 1, message = "Số lượng tuyển phải lớn hơn 0.")
        Integer quantity,

        @NotNull(message = "Vui lòng nhập mức lương tối thiểu.")
        @DecimalMin(value = "0.01", message = "Mức lương tối thiểu phải lớn hơn 0.")
        BigDecimal salaryMin,

        @NotNull(message = "Vui lòng nhập mức lương tối đa.")
        @DecimalMin(value = "0.01", message = "Mức lương tối đa phải lớn hơn 0.")
        BigDecimal salaryMax,

        @NotBlank(message = "Vui lòng nhập mô tả công việc.")
        String description,

        @NotBlank(message = "Vui lòng nhập yêu cầu ứng viên.")
        String requirements,

        String benefits,

        @NotNull(message = "Vui lòng chọn hạn nộp hồ sơ.")
        LocalDate deadline,

        Boolean submitForReview
) {
}
