package com.jobweb.modules.application.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.LocalDateTime;

public record UpdateApplicationStatusRequest(
        @NotBlank(message = "Vui lòng chọn trạng thái xử lý.")
        String status,

        @Size(max = 2000, message = "Phản hồi cho ứng viên tối đa 2000 ký tự.")
        String employerFeedback,

        LocalDateTime interviewTime,

        @Size(max = 255, message = "Địa điểm hoặc đường dẫn phỏng vấn tối đa 255 ký tự.")
        String interviewLocation,

        @Size(max = 1000, message = "Ghi chú tiến trình tối đa 1000 ký tự.")
        String note
) {
}
