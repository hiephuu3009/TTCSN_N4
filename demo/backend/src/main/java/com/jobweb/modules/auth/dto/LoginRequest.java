package com.jobweb.modules.auth.dto;

import jakarta.validation.constraints.NotBlank;

public record LoginRequest(
        @NotBlank(message = "Vui lòng nhập Email, Số điện thoại hoặc Tên đăng nhập.")
        String identifier,

        @NotBlank(message = "Vui lòng nhập mật khẩu.")
        String password,

        boolean rememberMe
) {
}
