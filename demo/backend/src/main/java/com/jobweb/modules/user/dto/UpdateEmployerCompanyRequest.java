package com.jobweb.modules.user.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record UpdateEmployerCompanyRequest(
        @NotBlank(message = "Vui lòng nhập tên doanh nghiệp.")
        @Size(max = 200, message = "Tên doanh nghiệp không vượt quá 200 ký tự.")
        String companyName,

        @NotBlank(message = "Vui lòng nhập mã số thuế.")
        @Pattern(regexp = "^[0-9A-Za-z-]{10,20}$", message = "Mã số thuế phải từ 10 đến 20 ký tự.")
        String taxCode,

        @Size(max = 120, message = "Người đại diện không vượt quá 120 ký tự.")
        String representative,

        Long industryId,

        @Size(max = 60, message = "Quy mô công ty không vượt quá 60 ký tự.")
        String companySize,

        @Email(message = "Email liên hệ không hợp lệ.")
        @Size(max = 120, message = "Email liên hệ không vượt quá 120 ký tự.")
        String contactEmail,

        @Pattern(regexp = "^$|^[0-9]{9,15}$", message = "Số điện thoại liên hệ phải gồm từ 9 đến 15 chữ số.")
        String contactPhone,

        @Size(max = 255, message = "Địa chỉ không vượt quá 255 ký tự.")
        String address,

        @Size(max = 255, message = "Website không vượt quá 255 ký tự.")
        @Pattern(
                regexp = "^$|^https?://[^\\s\"'<>]+$",
                message = "Website phải bắt đầu bằng http:// hoặc https:// và không chứa khoảng trắng."
        )
        String website,

        @Size(max = 4000, message = "Mô tả doanh nghiệp không vượt quá 4000 ký tự.")
        String description
) {
}
