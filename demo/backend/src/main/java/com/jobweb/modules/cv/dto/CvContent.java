package com.jobweb.modules.cv.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;
import java.util.List;

/**
 * Cấu trúc JSON lưu trong cột {@code cvs.content_json} của CV trực tuyến.
 */
public record CvContent(
        @NotBlank(message = "Vui lòng nhập họ và tên trên CV.")
        @Size(max = 120, message = "Họ và tên tối đa 120 ký tự.")
        String fullName,

        @Size(max = 120, message = "Vị trí ứng tuyển tối đa 120 ký tự.")
        String headline,

        @NotBlank(message = "Vui lòng nhập email liên hệ trên CV.")
        @Email(message = "Email trên CV không đúng định dạng.")
        @Size(max = 120, message = "Email tối đa 120 ký tự.")
        String email,

        @Size(max = 20, message = "Số điện thoại tối đa 20 ký tự.")
        String phone,

        @Size(max = 255, message = "Địa chỉ tối đa 255 ký tự.")
        String address,

        @Size(max = 500, message = "Đường dẫn ảnh đại diện tối đa 500 ký tự.")
        @Pattern(
                regexp = "^(/uploads/[a-zA-Z0-9_\\-/]+\\.(jpg|jpeg|png|webp))?$",
                message = "Đường dẫn ảnh đại diện CV không hợp lệ."
        )
        String avatarUrl,

        @Size(max = 20, message = "Giới tính tối đa 20 ký tự.")
        String gender,

        @Past(message = "Ngày sinh trên CV phải là ngày trong quá khứ.")
        LocalDate dob,

        @Size(max = 2000, message = "Mục tiêu nghề nghiệp tối đa 2000 ký tự.")
        String objective,

        @Valid
        @Size(max = 20, message = "Tối đa 20 mục học vấn.")
        List<EducationItem> education,

        @Valid
        @Size(max = 20, message = "Tối đa 20 mục kinh nghiệm làm việc.")
        List<ExperienceItem> experience,

        @Valid
        @Size(max = 30, message = "Tối đa 30 kỹ năng.")
        List<SkillItem> skills
) {

    public CvContent(
            String fullName,
            String headline,
            String email,
            String phone,
            String address,
            String objective,
            List<EducationItem> education,
            List<ExperienceItem> experience,
            List<SkillItem> skills
    ) {
        this(fullName, headline, email, phone, address, null, null, null, objective, education, experience, skills);
    }

    public record EducationItem(
            @NotBlank(message = "Vui lòng nhập tên trường / cơ sở đào tạo.")
            @Size(max = 160, message = "Tên trường tối đa 160 ký tự.")
            String school,

            @Size(max = 160, message = "Chuyên ngành tối đa 160 ký tự.")
            String major,

            @Size(max = 60, message = "Thời gian học tối đa 60 ký tự.")
            String period
    ) {
    }

    public record ExperienceItem(
            @NotBlank(message = "Vui lòng nhập tên công ty.")
            @Size(max = 160, message = "Tên công ty tối đa 160 ký tự.")
            String company,

            @NotBlank(message = "Vui lòng nhập chức danh / vị trí.")
            @Size(max = 160, message = "Chức danh tối đa 160 ký tự.")
            String role,

            @Size(max = 60, message = "Thời gian làm việc tối đa 60 ký tự.")
            String period,

            @Size(max = 1500, message = "Mô tả kinh nghiệm tối đa 1500 ký tự.")
            String summary
    ) {
    }

    public record SkillItem(
            @NotBlank(message = "Vui lòng nhập tên kỹ năng.")
            @Size(max = 100, message = "Tên kỹ năng tối đa 100 ký tự.")
            String name,

            @Min(value = 0, message = "Mức độ kỹ năng phải từ 0 đến 100%.")
            @Max(value = 100, message = "Mức độ kỹ năng phải từ 0 đến 100%.")
            int level
    ) {
    }
}
