package com.jobweb.modules.chatbot.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record ChatHistoryItem(
        @NotBlank(message = "Vai trò tin nhắn lịch sử không được để trống.")
        @Pattern(regexp = "^(user|model|assistant)$", message = "Vai trò lịch sử chỉ chấp nhận user, model hoặc assistant.")
        String role,

        @NotBlank(message = "Nội dung lịch sử không được để trống.")
        @Size(max = 1500, message = "Nội dung lịch sử tối đa 1500 ký tự.")
        String text
) {
}
