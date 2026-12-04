package com.jobweb.modules.admin.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record AdminUpdateUserRequest(
        @NotBlank(message = "Email không được để trống.")
        @Email(message = "Email không đúng định dạng.")
        @Size(max = 120, message = "Email tối đa 120 ký tự.")
        String email,

        @NotBlank(message = "Số điện thoại không được để trống.")
        @Pattern(regexp = "^[0-9+\\-\\s]{8,15}$", message = "Số điện thoại phải gồm 8–15 chữ số.")
        String phone,

        @Past(message = "Ngày sinh phải là ngày trong quá khứ.")
        LocalDate dob,

        @Size(max = 20, message = "Giới tính tối đa 20 ký tự.")
        String gender,

        @Size(max = 120, message = "Họ và tên tối đa 120 ký tự.")
        String fullName,

        @Size(max = 200, message = "Tên doanh nghiệp tối đa 200 ký tự.")
        String companyName,

        @Size(max = 120, message = "Người đại diện tối đa 120 ký tự.")
        String representative,

        @Size(max = 255, message = "Địa chỉ tối đa 255 ký tự.")
        String address,

        @Size(max = 500, message = "Lý do cập nhật tối đa 500 ký tự.")
        String reason
) {
}
