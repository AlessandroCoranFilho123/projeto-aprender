package com.aprender.backend.config;

import java.util.Arrays;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

import jakarta.servlet.FilterChain;
import org.junit.jupiter.api.Test;
import org.springframework.core.Ordered;
import org.springframework.mock.web.MockFilterChain;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.web.filter.CorsFilter;

class WebConfigTest {

    @Test
    void normalizesOriginsAndRemovesTrailingSlashes() {
        assertThat(WebConfig.normalizeOrigins(
                " https://app.example.com/ , https://second.example.com ,, https://app.example.com/ "))
                .containsExactly("https://app.example.com", "https://second.example.com");
    }

    @Test
    void returnsEmptyArrayForNullOrBlank() {
        assertThat(WebConfig.normalizeOrigins(null)).isEmpty();
        assertThat(WebConfig.normalizeOrigins(" , ")).isEmpty();
    }

    @Test
    void corsFilterRunsBeforeTheRateLimitFilter() throws Exception {
        WebConfig config = new WebConfig("https://app.example.com/");

        assertThat(config.corsFilter().getOrder())
                .isLessThan(Ordered.HIGHEST_PRECEDENCE + 10);
        assertThat(config.corsFilter().getFilter()).isInstanceOf(CorsFilter.class);
    }

    @Test
    void corsFilterExposesRateLimitHeadersToTheBrowser() throws Exception {
        WebConfig config = new WebConfig("https://app.example.com/");

        MockHttpServletRequest request = new MockHttpServletRequest("GET", "/api/v1/subjects");
        request.setRequestURI("/api/v1/subjects");
        request.addHeader("Origin", "https://app.example.com");
        MockHttpServletResponse response = new MockHttpServletResponse();
        FilterChain chain = new MockFilterChain();

        config.corsFilter().getFilter().doFilter(request, response, chain);

        List<String> expose = Arrays.stream(
                        response.getHeader("Access-Control-Expose-Headers").split(","))
                .map(String::trim)
                .toList();
        assertThat(expose).contains("Retry-After", "X-RateLimit-Limit", "X-RateLimit-Remaining");
        assertThat(response.getHeader("Access-Control-Allow-Origin"))
                .isEqualTo("https://app.example.com");
    }
}
