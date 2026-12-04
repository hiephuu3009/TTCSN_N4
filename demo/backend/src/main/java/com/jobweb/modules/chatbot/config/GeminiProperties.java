package com.jobweb.modules.chatbot.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.util.StringUtils;

@ConfigurationProperties(prefix = "app.gemini")
public class GeminiProperties {

    private boolean enabled = true;
    private String apiKey = "";
    private String baseUrl = "https://generativelanguage.googleapis.com/v1beta";
    private String primaryModel = "gemini-3.5-flash-lite";
    private String reasoningModel = "gemini-3.8-flash";
    private String fallbackModel = "gemini-2.5-flash-lite";
    private int connectTimeoutMs = 3000;
    private int readTimeoutMs = 12000;
    private int maxOutputTokens = 768;
    private double temperature = 0.2;
    private int maxToolRounds = 2;
    private int historyWindow = 8;
    private RateLimit rateLimit = new RateLimit();

    public boolean isConfigured() {
        return enabled && StringUtils.hasText(apiKey);
    }

    public boolean isEnabled() {
        return enabled;
    }

    public void setEnabled(boolean enabled) {
        this.enabled = enabled;
    }

    public String getApiKey() {
        return apiKey;
    }

    public void setApiKey(String apiKey) {
        this.apiKey = apiKey;
    }

    public String getBaseUrl() {
        return baseUrl;
    }

    public void setBaseUrl(String baseUrl) {
        this.baseUrl = baseUrl;
    }

    public String getPrimaryModel() {
        return primaryModel;
    }

    public void setPrimaryModel(String primaryModel) {
        this.primaryModel = primaryModel;
    }

    public String getReasoningModel() {
        return reasoningModel;
    }

    public void setReasoningModel(String reasoningModel) {
        this.reasoningModel = reasoningModel;
    }

    public String getFallbackModel() {
        return fallbackModel;
    }

    public void setFallbackModel(String fallbackModel) {
        this.fallbackModel = fallbackModel;
    }

    public int getConnectTimeoutMs() {
        return connectTimeoutMs;
    }

    public void setConnectTimeoutMs(int connectTimeoutMs) {
        this.connectTimeoutMs = connectTimeoutMs;
    }

    public int getReadTimeoutMs() {
        return readTimeoutMs;
    }

    public void setReadTimeoutMs(int readTimeoutMs) {
        this.readTimeoutMs = readTimeoutMs;
    }

    public int getMaxOutputTokens() {
        return maxOutputTokens;
    }

    public void setMaxOutputTokens(int maxOutputTokens) {
        this.maxOutputTokens = maxOutputTokens;
    }

    public double getTemperature() {
        return temperature;
    }

    public void setTemperature(double temperature) {
        this.temperature = temperature;
    }

    public int getMaxToolRounds() {
        return maxToolRounds;
    }

    public void setMaxToolRounds(int maxToolRounds) {
        this.maxToolRounds = maxToolRounds;
    }

    public int getHistoryWindow() {
        return historyWindow;
    }

    public void setHistoryWindow(int historyWindow) {
        this.historyWindow = historyWindow;
    }

    public RateLimit getRateLimit() {
        return rateLimit;
    }

    public void setRateLimit(RateLimit rateLimit) {
        this.rateLimit = rateLimit;
    }

    public static class RateLimit {
        private int guestPerMinute = 10;
        private int guestPerHour = 40;
        private int userPerMinute = 20;
        private int userPerHour = 120;

        public int getGuestPerMinute() {
            return guestPerMinute;
        }

        public void setGuestPerMinute(int guestPerMinute) {
            this.guestPerMinute = guestPerMinute;
        }

        public int getGuestPerHour() {
            return guestPerHour;
        }

        public void setGuestPerHour(int guestPerHour) {
            this.guestPerHour = guestPerHour;
        }

        public int getUserPerMinute() {
            return userPerMinute;
        }

        public void setUserPerMinute(int userPerMinute) {
            this.userPerMinute = userPerMinute;
        }

        public int getUserPerHour() {
            return userPerHour;
        }

        public void setUserPerHour(int userPerHour) {
            this.userPerHour = userPerHour;
        }
    }
}
