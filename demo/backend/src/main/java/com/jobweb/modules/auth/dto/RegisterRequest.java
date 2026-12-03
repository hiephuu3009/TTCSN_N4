package com.jobweb.modules.auth.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
        @NotBlank(message = "Vui lòng chọn vai trò tài khoản.")
        String role,

        @NotBlank(message = "Vui lòng nhập tên đăng nhập.")
        @Size(min = 3, max = 50, message = "Tên đăng nhập phải từ 3 đến 50 ký tự.")
        @Pattern(regexp = "^[a-zA-Z0-9._-]+$", message = "Tên đăng nhập chỉ gồm chữ, số và ký tự . _ -")
        String username,

        @NotBlank(message = "Vui lòng nhập email.")
        @Email(message = "Địa chỉ email không hợp lệ.")
        @Size(max = 120, message = "Email không vượt quá 120 ký tự.")
        String email,

        @NotBlank(message = "Vui lòng nhập số điện thoại.")
        @Pattern(regexp = "^[0-9]{9,15}$", message = "Số điện thoại phải gồm từ 9 đến 15 chữ số.")
        String phone,

        @NotBlank(message = "Vui lòng nhập mật khẩu.")
        @Size(min = 6, max = 100, message = "Mật khẩu phải có ít nhất 6 ký tự.")
        String password,

        @Size(max = 120, message = "Họ tên không vượt quá 120 ký tự.")
        String fullName,

        @Size(max = 200, message = "Tên công ty không vượt quá 200 ký tự.")
        String companyName,

        @Size(max = 20, message = "Mã số thuế không vượt quá 20 ký tự.")
        String taxCode
) {
}
