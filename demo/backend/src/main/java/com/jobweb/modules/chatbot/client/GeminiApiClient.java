package com.jobweb.modules.chatbot.client;

import java.util.List;
import java.util.Map;

public interface GeminiApiClient {

    GeminiTurnResponse generateContent(GeminiTurnRequest request);

    record GeminiTurnRequest(
            String model,
            String systemInstruction,
            List<Map<String, Object>> contents,
            List<Map<String, Object>> functionDeclarations,
            double temperature,
            int maxOutputTokens
    ) {
    }

    record GeminiFunctionCall(
            String name,
            Map<String, Object> args
    ) {
    }

    record GeminiTurnResponse(
            String modelUsed,
            String text,
            List<GeminiFunctionCall> functionCalls,
            List<Map<String, Object>> rawModelParts
    ) {
        public boolean hasFunctionCalls() {
            return functionCalls != null && !functionCalls.isEmpty();
        }
    }

    class GeminiApiException extends RuntimeException {
        private final int statusCode;

        public GeminiApiException(String message, int statusCode, Throwable cause) {
            super(message, cause);
            this.statusCode = statusCode;
        }

        public GeminiApiException(String message, int statusCode) {
            super(message);
            this.statusCode = statusCode;
        }

        public int getStatusCode() {
            return statusCode;
        }
    }
}
