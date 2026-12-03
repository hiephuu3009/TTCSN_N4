package com.jobweb.modules.user.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record UpdateSeekerProfileRequest(
        @NotBlank(message = "Vui lòng nhập họ và tên.")
        @Size(max = 120, message = "Họ và tên không vượt quá 120 ký tự.")
        String fullName,

        @NotBlank(message = "Vui lòng nhập địa chỉ email.")
        @Email(message = "Địa chỉ email không hợp lệ.")
        @Size(max = 120, message = "Email không vượt quá 120 ký tự.")
        String email,

        @NotBlank(message = "Vui lòng nhập số điện thoại.")
        @Pattern(regexp = "^[0-9]{9,15}$", message = "Số điện thoại phải gồm từ 9 đến 15 chữ số.")
        String phone,

        @Past(message = "Ngày sinh phải là ngày trong quá khứ.")
        LocalDate dob,

        @Size(max = 20, message = "Giới tính không vượt quá 20 ký tự.")
        String gender,

        @Size(max = 255, message = "Địa chỉ không vượt quá 255 ký tự.")
        String address,

        @Size(max = 2000, message = "Tóm tắt học vấn không vượt quá 2000 ký tự.")
        String educationSummary,

        @Size(max = 3000, message = "Tóm tắt kinh nghiệm không vượt quá 3000 ký tự.")
        String experienceSummary
) {
}
