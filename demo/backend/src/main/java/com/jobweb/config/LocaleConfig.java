package com.jobweb.config;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.MessageSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.support.ResourceBundleMessageSource;
import org.springframework.util.StringUtils;
import org.springframework.web.servlet.LocaleResolver;

import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Locale;

/**
 * Configures bilingual i18n resolution (Vietnamese default, English supported).
 * Resolves locale from Accept-Language header or jobweb_lang cookie without breaking existing VI defaults.
 */
@Configuration
public class LocaleConfig {

    public static final Locale LOCALE_VI = Locale.forLanguageTag("vi");
    public static final Locale LOCALE_EN = Locale.forLanguageTag("en");
    public static final String LANG_COOKIE_NAME = "jobweb_lang";
    private static final List<Locale> SUPPORTED = List.of(LOCALE_VI, LOCALE_EN);

    @Bean
    public MessageSource messageSource() {
        ResourceBundleMessageSource source = new ResourceBundleMessageSource();
        source.setBasename("i18n/messages");
        source.setDefaultEncoding(StandardCharsets.UTF_8.name());
        source.setFallbackToSystemLocale(false);
        source.setDefaultLocale(LOCALE_VI);
        source.setUseCodeAsDefaultMessage(true);
        return source;
    }

    @Bean
    public LocaleResolver localeResolver() {
        return new LocaleResolver() {
            @Override
            public Locale resolveLocale(HttpServletRequest request) {
                String acceptLang = request.getHeader("Accept-Language");
                if (StringUtils.hasText(acceptLang)) {
                    Locale matched = matchSupportedLocale(acceptLang);
                    if (matched != null) {
                        return matched;
                    }
                }
                Cookie[] cookies = request.getCookies();
                if (cookies != null) {
                    for (Cookie cookie : cookies) {
                        if (LANG_COOKIE_NAME.equals(cookie.getName()) && StringUtils.hasText(cookie.getValue())) {
                            Locale matched = matchSupportedLocale(cookie.getValue());
                            if (matched != null) {
                                return matched;
                            }
                        }
                    }
                }
                return LOCALE_VI;
            }

            @Override
            public void setLocale(HttpServletRequest request, HttpServletResponse response, Locale locale) {
                // Stateless resolution via Accept-Language header or jobweb_lang cookie
            }
        };
    }

    private Locale matchSupportedLocale(String raw) {
        String normalized = raw.trim().toLowerCase(Locale.ROOT);
        if (normalized.isEmpty()) {
            return null;
        }
        String primary = normalized.split(",")[0].split(";")[0].trim();
        for (Locale candidate : SUPPORTED) {
            if (primary.equals(candidate.getLanguage()) || primary.startsWith(candidate.getLanguage() + "-")) {
                return candidate;
            }
        }
        return null;
    }
}
