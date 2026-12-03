package com.jobweb.modules.admin.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record VerifyEmployerRequest(
        @NotBlank(message = "Vui lòng chọn trạng thái xác minh.")
        String verificationStatus,

        @Size(max = 500, message = "Lý do tối đa 500 ký tự.")
        String reason
) {
}
