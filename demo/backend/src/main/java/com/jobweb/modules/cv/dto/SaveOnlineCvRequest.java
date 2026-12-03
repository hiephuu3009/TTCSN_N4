package com.jobweb.modules.cv.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record SaveOnlineCvRequest(
        @NotBlank(message = "Vui lòng nhập tiêu đề CV.")
        @Size(max = 180, message = "Tiêu đề CV tối đa 180 ký tự.")
        String title,

        @NotBlank(message = "Vui lòng chọn mẫu CV.")
        @Pattern(regexp = "^t[0-3]$", message = "Mẫu CV không hợp lệ (chỉ chấp nhận t0, t1, t2, t3).")
        String templateCode,

        @NotNull(message = "Vui lòng nhập nội dung CV.")
        @Valid
        CvContent content,

        Boolean isDefault,

        Boolean isPublic
) {
}
