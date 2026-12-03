package com.jobweb.modules.admin.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record LockUserRequest(
        @NotNull(message = "Vui lòng chỉ định trạng thái khóa/mở khóa.")
        Boolean locked,

        @Size(max = 500, message = "Lý do tối đa 500 ký tự.")
        String reason
) {
}
