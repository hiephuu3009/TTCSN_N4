package com.jobweb.modules.auth.dto;

public record AuthResponse(
        String accessToken,
        String tokenType,
        long expiresInMs,
        AuthUserResponse user
) {
    public static AuthResponse of(String accessToken, long expiresInMs, AuthUserResponse user) {
        return new AuthResponse(accessToken, "Bearer", expiresInMs, user);
    }
}
