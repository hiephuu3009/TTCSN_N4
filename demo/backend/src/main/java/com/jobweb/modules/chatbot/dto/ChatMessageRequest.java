package com.jobweb.modules.chatbot.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.util.List;

public record ChatMessageRequest(
        @Size(max = 64, message = "Mã phiên trò chuyện tối đa 64 ký tự.")
        String sessionId,

        @NotBlank(message = "Vui lòng nhập nội dung câu hỏi.")
        @Size(max = 1000, message = "Tin nhắn tối đa 1000 ký tự.")
        String message,

        @Positive(message = "Mã tin tuyển dụng ngữ cảnh không hợp lệ.")
        Long contextJobId,

        @Size(max = 8, message = "Lịch sử hội thoại gửi kèm tối đa 8 tin nhắn gần nhất.")
        List<@Valid ChatHistoryItem> history
) {
}
