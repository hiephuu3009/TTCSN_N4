package com.jobweb.modules.application.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record ApplyJobRequest(
        @NotNull(message = "Vui lòng chọn tin tuyển dụng.")
        Long jobId,

        @NotNull(message = "Vui lòng chọn CV để ứng tuyển.")
        Long cvId,

        @Size(max = 3000, message = "Thư giới thiệu tối đa 3000 ký tự.")
        String coverLetter
) {
}
