package com.jobweb.modules.admin.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record SaveCategoryRequest(
        @NotBlank(message = "Vui lòng chọn nhóm danh mục.")
        String type,

        @NotBlank(message = "Tên danh mục không được để trống.")
        @Size(max = 120, message = "Tên danh mục tối đa 120 ký tự.")
        String name,

        @Size(max = 140, message = "Slug tối đa 140 ký tự.")
        String slug,

        Boolean active
) {
}
