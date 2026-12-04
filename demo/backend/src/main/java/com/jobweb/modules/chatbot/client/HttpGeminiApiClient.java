package com.jobweb.modules.chatbot.client;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.jobweb.modules.chatbot.config.GeminiProperties;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Component
public class HttpGeminiApiClient implements GeminiApiClient {

    private static final Logger log = LoggerFactory.getLogger(HttpGeminiApiClient.class);
    private static final TypeReference<Map<String, Object>> MAP_TYPE = new TypeReference<>() {
    };

    private final RestClient restClient;
    private final GeminiProperties properties;
    private final ObjectMapper objectMapper;

    public HttpGeminiApiClient(
            @Qualifier("geminiRestClient") RestClient restClient,
            GeminiProperties properties,
            ObjectMapper objectMapper
    ) {
        this.restClient = restClient;
        this.properties = properties;
        this.objectMapper = objectMapper;
    }

    @Override
    public GeminiTurnResponse generateContent(GeminiTurnRequest request) {
        if (!properties.isConfigured()) {
            throw new GeminiApiException("Gemini API key is not configured.", 503);
        }

        String primaryModel = StringUtils.hasText(request.model())
                ? request.model()
                : properties.getPrimaryModel();

        try {
            return invokeModel(primaryModel, request);
        } catch (GeminiApiException ex) {
            String fallbackModel = properties.getFallbackModel();
            if (StringUtils.hasText(fallbackModel) && !fallbackModel.equals(primaryModel)) {
                log.warn("Gemini primary model '{}' failed (status={}), retrying with fallback model '{}'",
                        primaryModel, ex.getStatusCode(), fallbackModel);
                return invokeModel(fallbackModel, request);
            }
            throw ex;
        }
    }

    private GeminiTurnResponse invokeModel(String model, GeminiTurnRequest request) {
        Map<String, Object> body = new LinkedHashMap<>();

        if (StringUtils.hasText(request.systemInstruction())) {
            body.put("system_instruction", Map.of(
                    "parts", List.of(Map.of("text", request.systemInstruction()))
            ));
        }

        body.put("contents", request.contents());

        if (request.functionDeclarations() != null && !request.functionDeclarations().isEmpty()) {
            body.put("tools", List.of(Map.of("functionDeclarations", request.functionDeclarations())));
            body.put("toolConfig", Map.of(
                    "functionCallingConfig", Map.of("mode", "AUTO")
            ));
        }

        body.put("generationConfig", Map.of(
                "temperature", request.temperature(),
                "maxOutputTokens", request.maxOutputTokens()
        ));

        try {
            String responseBody = restClient.post()
                    .uri("/models/{model}:generateContent", model)
                    .header("x-goog-api-key", properties.getApiKey())
                    .contentType(MediaType.APPLICATION_JSON)
                    .accept(MediaType.APPLICATION_JSON)
                    .body(body)
                    .retrieve()
                    .body(String.class);

            return parseResponse(model, responseBody);
        } catch (RestClientResponseException ex) {
            log.warn("Gemini REST error for model '{}': status={}", model, ex.getStatusCode().value());
            throw new GeminiApiException(
                    "Gemini API request failed with status " + ex.getStatusCode().value(),
                    ex.getStatusCode().value(),
                    ex
            );
        } catch (Exception ex) {
            log.warn("Gemini REST transport error for model '{}': {}", model, ex.getMessage());
            throw new GeminiApiException("Gemini API request failed: " + ex.getMessage(), 503, ex);
        }
    }

    private GeminiTurnResponse parseResponse(String model, String responseBody) throws Exception {
        if (!StringUtils.hasText(responseBody)) {
            throw new GeminiApiException("Empty response from Gemini API.", 502);
        }

        JsonNode root = objectMapper.readTree(responseBody);
        JsonNode candidates = root.path("candidates");
        if (!candidates.isArray() || candidates.isEmpty()) {
            throw new GeminiApiException("No candidates returned from Gemini API.", 502);
        }

        JsonNode partsNode = candidates.get(0).path("content").path("parts");
        StringBuilder textBuilder = new StringBuilder();
        List<GeminiFunctionCall> functionCalls = new ArrayList<>();
        List<Map<String, Object>> rawParts = new ArrayList<>();

        if (partsNode.isArray()) {
            for (JsonNode part : partsNode) {
                Map<String, Object> rawPart = objectMapper.convertValue(part, MAP_TYPE);
                rawParts.add(rawPart);

                if (part.hasNonNull("text")) {
                    if (!textBuilder.isEmpty()) {
                        textBuilder.append('\n');
                    }
                    textBuilder.append(part.get("text").asText());
                }

                if (part.has("functionCall") && part.get("functionCall").isObject()) {
                    JsonNode fc = part.get("functionCall");
                    String name = fc.path("name").asText("");
                    Map<String, Object> args = fc.has("args") && fc.get("args").isObject()
                            ? objectMapper.convertValue(fc.get("args"), MAP_TYPE)
                            : Map.of();
                    if (StringUtils.hasText(name)) {
                        functionCalls.add(new GeminiFunctionCall(name, args));
                    }
                }
            }
        }

        return new GeminiTurnResponse(model, textBuilder.toString().trim(), functionCalls, rawParts);
    }
}
