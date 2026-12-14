package com.aprender.backend.config;

import java.util.Arrays;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.Ordered;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

/**
 * CORS da API. O filtro roda antes de qualquer outro filtro da aplicacao
 * (incluindo o limite de requisicoes), de modo que toda resposta da API --
 * inclusive um 429 gerado antes do DispatcherServlet -- carrega os cabecalhos
 * de acesso para as origens configuradas.
 *
 * As origens sao configuraveis por APP_CORS_ORIGINS (separadas por virgula).
 */
@Configuration
public class WebConfig {

    private final String[] allowedOrigins;

    public WebConfig(
            @Value("${app.cors.allowed-origins:http://localhost:3000,http://127.0.0.1:3000}")
            String allowedOrigins) {
        this.allowedOrigins = normalizeOrigins(allowedOrigins);
    }

    @Bean
    public FilterRegistrationBean<CorsFilter> corsFilter() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(Arrays.asList(allowedOrigins));
        configuration.setAllowedMethods(List.of("GET", "POST", "OPTIONS"));
        configuration.setAllowedHeaders(List.of("*"));
        configuration.setExposedHeaders(
                List.of("Retry-After", "X-RateLimit-Limit", "X-RateLimit-Remaining"));
        configuration.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/api/**", configuration);

        FilterRegistrationBean<CorsFilter> registration =
                new FilterRegistrationBean<>(new CorsFilter(source));
        registration.setOrder(Ordered.HIGHEST_PRECEDENCE);
        return registration;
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
