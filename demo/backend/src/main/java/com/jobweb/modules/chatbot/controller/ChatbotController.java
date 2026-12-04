package com.jobweb.modules.chatbot.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.modules.chatbot.dto.ChatMessageRequest;
import com.jobweb.modules.chatbot.dto.ChatReplyResponse;
import com.jobweb.modules.chatbot.dto.ChatSessionDetailResponse;
import com.jobweb.modules.chatbot.dto.ChatSessionSummaryResponse;
import com.jobweb.modules.chatbot.service.ChatbotService;
import com.jobweb.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.util.List;
import java.util.Locale;

@RestController
@RequestMapping("/api/v1/chatbot")
@Tag(name = "AI Chatbot", description = "Trợ lý tìm việc và tra cứu việc làm bằng ngôn ngữ tự nhiên (Gemini API Function Calling)")
public class ChatbotController {

    private final ChatbotService chatbotService;

    public ChatbotController(ChatbotService chatbotService) {
        this.chatbotService = chatbotService;
    }

    @PostMapping("/message")
    @Operation(summary = "Gửi câu hỏi ngôn ngữ tự nhiên tới Trợ lý AI JobWeb (hỗ trợ cả Guest & người dùng đã đăng nhập)")
    public ResponseEntity<ApiResponse<ChatReplyResponse>> sendMessage(
            @Valid @RequestBody ChatMessageRequest request,
            @AuthenticationPrincipal UserPrincipal principal,
            HttpServletRequest httpRequest,
            Locale locale
    ) {
        String clientIp = resolveClientIp(httpRequest);
        ChatReplyResponse response = chatbotService.processMessage(request, principal, clientIp, locale);
        return ResponseEntity.ok(ApiResponse.ok(response));
    }

    @PostMapping(value = "/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    @Operation(summary = "Gửi câu hỏi ngôn ngữ tự nhiên với phản hồi trực tuyến SSE Streaming")
    public SseEmitter streamMessage(
            @Valid @RequestBody ChatMessageRequest request,
            @AuthenticationPrincipal UserPrincipal principal,
            HttpServletRequest httpRequest,
            Locale locale
    ) {
        String clientIp = resolveClientIp(httpRequest);
        return chatbotService.streamMessage(request, principal, clientIp, locale);
    }

    @GetMapping("/sessions")
    @PreAuthorize("isAuthenticated()")
    @Operation(summary = "Danh sách các phiên trò chuyện AI của người dùng hiện tại (Anti-IDOR)")
    public ResponseEntity<ApiResponse<List<ChatSessionSummaryResponse>>> listSessions(
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return ResponseEntity.ok(ApiResponse.ok(chatbotService.listMySessions(principal)));
    }

    @GetMapping("/sessions/{sessionId}/messages")
    @PreAuthorize("isAuthenticated()")
    @Operation(summary = "Lịch sử tin nhắn chi tiết của 1 phiên trò chuyện (Anti-IDOR)")
    public ResponseEntity<ApiResponse<ChatSessionDetailResponse>> getSessionMessages(
            @PathVariable("sessionId") String sessionId,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return ResponseEntity.ok(ApiResponse.ok(chatbotService.getSessionMessages(sessionId, principal)));
    }

    @DeleteMapping("/sessions/{sessionId}")
    @PreAuthorize("isAuthenticated()")
    @Operation(summary = "Xóa mềm 1 phiên trò chuyện của người dùng hiện tại (Anti-IDOR)")
    public ResponseEntity<ApiResponse<Void>> deleteSession(
            @PathVariable("sessionId") String sessionId,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        chatbotService.deleteSession(sessionId, principal);
        return ResponseEntity.ok(ApiResponse.ok(null, "Đã xóa phiên trò chuyện."));
    }

    private static String resolveClientIp(HttpServletRequest request) {
        String forwarded = request.getHeader("X-Forwarded-For");
        if (StringUtils.hasText(forwarded)) {
            int comma = forwarded.indexOf(',');
            return (comma > 0 ? forwarded.substring(0, comma) : forwarded).trim();
        }
        return request.getRemoteAddr();
    }
}
