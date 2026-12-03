package com.jobweb.modules.admin.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ModerateJobRequest(
        @NotBlank(message = "Vui lòng chọn hành động kiểm duyệt.")
        String action,

        @Size(max = 1000, message = "Lý do kiểm duyệt tối đa 1000 ký tự.")
        String reason
) {
}
