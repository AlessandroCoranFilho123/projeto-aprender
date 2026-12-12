package com.aprender.backend.web;

import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockFilterChain;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;

class RateLimitFilterTest {

    private static final Clock CLOCK = Clock.fixed(Instant.parse("2026-12-12T12:00:00Z"), ZoneOffset.UTC);

    @Test
    void blocksAfterReadLimit() throws Exception {
        RateLimitFilter filter = new RateLimitFilter(true, 2, 10, 60, CLOCK);

        assertThat(call(filter, "GET", "/api/subjects", null).getStatus()).isEqualTo(200);
        assertThat(call(filter, "GET", "/api/subjects", null).getStatus()).isEqualTo(200);

        MockHttpServletResponse blocked = call(filter, "GET", "/api/subjects", null);
        assertThat(blocked.getStatus()).isEqualTo(429);
        assertThat(blocked.getHeader("Retry-After")).isEqualTo("60");
        assertThat(blocked.getHeader("X-RateLimit-Limit")).isEqualTo("2");
        assertThat(blocked.getHeader("X-RateLimit-Remaining")).isEqualTo("0");
        assertThat(blocked.getContentType()).contains("application/json");
        assertThat(blocked.getContentAsString()).contains("Limite de requisicoes");
    }

    @Test
    void attemptLimitIsStricterAndIndependentFromReads() throws Exception {
        RateLimitFilter filter = new RateLimitFilter(true, 100, 1, 60, CLOCK);
        String path = "/api/skills/00000000-0000-0000-0000-000000000001/questions/"
                + "00000000-0000-0000-0000-000000000002/attempt";

        assertThat(call(filter, "POST", path, "203.0.113.10").getStatus()).isEqualTo(200);
        assertThat(call(filter, "POST", path, "203.0.113.10").getStatus()).isEqualTo(429);

        // Leituras do mesmo cliente continuam permitidas.
        assertThat(call(filter, "GET", "/api/subjects", "203.0.113.10").getStatus()).isEqualTo(200);
    }

    @Test
    void separatesClientsByRemoteAddress() throws Exception {
        RateLimitFilter filter = new RateLimitFilter(true, 1, 10, 60, CLOCK);

        assertThat(call(filter, "GET", "/api/subjects", "203.0.113.1").getStatus()).isEqualTo(200);
        assertThat(call(filter, "GET", "/api/subjects", "203.0.113.1").getStatus()).isEqualTo(429);
        assertThat(call(filter, "GET", "/api/subjects", "203.0.113.2").getStatus()).isEqualTo(200);
    }

    @Test
    void ignoresPreflightAndNonApiPaths() throws Exception {
        RateLimitFilter filter = new RateLimitFilter(true, 1, 1, 60, CLOCK);
        String path = "/api/subjects";

        assertThat(call(filter, "GET", path, null).getStatus()).isEqualTo(200);
        assertThat(call(filter, "OPTIONS", path, null).getStatus()).isEqualTo(200);
        assertThat(call(filter, "GET", "/api/subjects", null).getStatus()).isEqualTo(429);
        assertThat(call(filter, "GET", "/index.html", null).getStatus()).isEqualTo(200);
    }

    @Test
    void disabledFilterNeverBlocks() throws Exception {
        RateLimitFilter filter = new RateLimitFilter(false, 1, 1, 60, CLOCK);

        for (int i = 0; i < 5; i++) {
            assertThat(call(filter, "GET", "/api/subjects", null).getStatus()).isEqualTo(200);
        }
    }

    private static MockHttpServletResponse call(RateLimitFilter filter, String method, String path,
            String remoteAddress) throws Exception {
        MockHttpServletRequest request = new MockHttpServletRequest(method, path);
        request.setRequestURI(path);
        request.setRemoteAddr(remoteAddress == null ? "198.51.100.7" : remoteAddress);
        MockHttpServletResponse response = new MockHttpServletResponse();
        filter.doFilter(request, response, new MockFilterChain());
        return response;
    }
}
