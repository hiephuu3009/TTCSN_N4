package com.jobweb.modules.cv.dto;

import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record UpdateCvSettingsRequest(
        @Size(max = 180, message = "Tiêu đề CV tối đa 180 ký tự.")
        String title,

        @Pattern(regexp = "^t[0-3]$", message = "Mẫu CV không hợp lệ (chỉ chấp nhận t0, t1, t2, t3).")
        String templateCode,

        Boolean isDefault,

        Boolean isPublic
) {
}
