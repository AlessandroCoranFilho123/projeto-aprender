package com.aprender.backend.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.util.Arrays;

/**
 * Libera o frontend (Next.js) para chamar a API. As origens sao
 * configuraveis por APP_CORS_ORIGINS (separadas por virgula).
 */
@Configuration
public class WebConfig implements WebMvcConfigurer {

    private final String[] allowedOrigins;

    public WebConfig(
            @Value("${app.cors.allowed-origins:http://localhost:3000,http://127.0.0.1:3000}")
            String allowedOrigins) {
        this.allowedOrigins = normalizeOrigins(allowedOrigins);
    }

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins(allowedOrigins)
                .allowedMethods("GET", "POST", "OPTIONS")
                .allowedHeaders("*")
                .maxAge(3600);
    }

    /**
     * Remove espacos, entradas vazias e a barra final. O cabecalho Origin do
     * navegador nunca tem barra final; sem isso uma origem configurada como
     * "https://app.vercel.app/" nunca casaria.
     */
    static String[] normalizeOrigins(String origins) {
        if (origins == null) {
            return new String[0];
        }
        return Arrays.stream(origins.split(","))
                .map(String::trim)
                .map(WebConfig::stripTrailingSlash)
                .filter(origin -> !origin.isEmpty())
                .distinct()
                .toArray(String[]::new);
    }

    private static String stripTrailingSlash(String value) {
        String result = value;
        while (result.endsWith("/")) {
            result = result.substring(0, result.length() - 1);
        }
        return result;
    }
}
