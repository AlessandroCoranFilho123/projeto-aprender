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

        assertThat(call(filter, "GET", "/api/v1/subjects", null).getStatus()).isEqualTo(200);
        assertThat(call(filter, "GET", "/api/v1/subjects", null).getStatus()).isEqualTo(200);

        MockHttpServletResponse blocked = call(filter, "GET", "/api/v1/subjects", null);
        assertThat(blocked.getStatus()).isEqualTo(429);
        assertThat(blocked.getHeader("Retry-After")).isEqualTo("60");
        assertThat(blocked.getHeader("X-RateLimit-Limit")).isEqualTo("2");
        assertThat(blocked.getHeader("X-RateLimit-Remaining")).isEqualTo("0");
        assertThat(blocked.getContentType()).contains("application/problem+json");
        assertThat(blocked.getContentAsString()).contains("Limite de requisições");
        assertThat(blocked.getContentAsString()).contains("\"code\":\"RATE_LIMITED\"");
    }

    @Test
    void attemptLimitIsStricterAndIndependentFromReads() throws Exception {
        RateLimitFilter filter = new RateLimitFilter(true, 100, 1, 60, CLOCK);
        String path = "/api/v1/skills/00000000-0000-0000-0000-000000000001/questions/"
                + "00000000-0000-0000-0000-000000000002/attempt";

        assertThat(call(filter, "POST", path, "203.0.113.10").getStatus()).isEqualTo(200);
        assertThat(call(filter, "POST", path, "203.0.113.10").getStatus()).isEqualTo(429);

        // Leituras do mesmo cliente continuam permitidas.
        assertThat(call(filter, "GET", "/api/v1/subjects", "203.0.113.10").getStatus()).isEqualTo(200);
    }

    @Test
    void separatesClientsByRemoteAddress() throws Exception {
        RateLimitFilter filter = new RateLimitFilter(true, 1, 10, 60, CLOCK);

        assertThat(call(filter, "GET", "/api/v1/subjects", "203.0.113.1").getStatus()).isEqualTo(200);
        assertThat(call(filter, "GET", "/api/v1/subjects", "203.0.113.1").getStatus()).isEqualTo(429);
        assertThat(call(filter, "GET", "/api/v1/subjects", "203.0.113.2").getStatus()).isEqualTo(200);
    }

    @Test
    void ignoresPreflightAndNonApiPaths() throws Exception {
        RateLimitFilter filter = new RateLimitFilter(true, 1, 1, 60, CLOCK);
        String path = "/api/v1/subjects";

        assertThat(call(filter, "GET", path, null).getStatus()).isEqualTo(200);
        assertThat(call(filter, "OPTIONS", path, null).getStatus()).isEqualTo(200);
        assertThat(call(filter, "GET", "/api/v1/subjects", null).getStatus()).isEqualTo(429);
        assertThat(call(filter, "GET", "/index.html", null).getStatus()).isEqualTo(200);
    }

    @Test
    void disabledFilterNeverBlocks() throws Exception {
        RateLimitFilter filter = new RateLimitFilter(false, 1, 1, 60, CLOCK);

        for (int i = 0; i < 5; i++) {
            assertThat(call(filter, "GET", "/api/v1/subjects", null).getStatus()).isEqualTo(200);
        }
    }

    private static MockHttpServletResponse call(RateLimitFilter filter, String method, String path,
            String remoteAddress) throws Exception {
        return call(filter, method, path, remoteAddress, null);
    }

    private static MockHttpServletResponse call(RateLimitFilter filter, String method, String path,
            String remoteAddress, String forwardedFor) throws Exception {
        MockHttpServletRequest request = new MockHttpServletRequest(method, path);
        request.setRequestURI(path);
        request.setRemoteAddr(remoteAddress == null ? "198.51.100.7" : remoteAddress);
        if (forwardedFor != null) {
            request.addHeader("X-Forwarded-For", forwardedFor);
        }
        MockHttpServletResponse response = new MockHttpServletResponse();
        filter.doFilter(request, response, new MockFilterChain());
        return response;
    }

    @Test
    void spoofingLeftmostEntriesDoesNotEscapeTheLimit() throws Exception {
        RateLimitFilter filter = new RateLimitFilter(true, 1, 1, 60, CLOCK);

        // Mesmo cliente visto pelo proxy (ultima entrada); o atacante variando
        // apenas as entradas a esquerda nao cria buckets novos.
        assertThat(call(filter, "GET", "/api/v1/subjects", "127.0.0.1",
                "1.2.3.4, 203.0.113.9").getStatus()).isEqualTo(200);
        assertThat(call(filter, "GET", "/api/v1/subjects", "127.0.0.1",
                "5.6.7.8, 203.0.113.9").getStatus()).isEqualTo(429);
        assertThat(call(filter, "GET", "/api/v1/subjects", "127.0.0.1",
                "9.9.9.9, 203.0.113.9").getStatus()).isEqualTo(429);
    }

    @Test
    void differentRightmostEntriesGetIndependentBuckets() throws Exception {
        RateLimitFilter filter = new RateLimitFilter(true, 1, 1, 60, CLOCK);

        assertThat(call(filter, "GET", "/api/v1/subjects", "127.0.0.1",
                "1.2.3.4, 203.0.113.1").getStatus()).isEqualTo(200);
        assertThat(call(filter, "GET", "/api/v1/subjects", "127.0.0.1",
                "1.2.3.4, 203.0.113.2").getStatus()).isEqualTo(200);
    }

    @Test
    void fallsBackToPeerAddressWhenHeaderIsAbsentOrInvalid() throws Exception {
        RateLimitFilter filter = new RateLimitFilter(true, 1, 1, 60, CLOCK);

        assertThat(call(filter, "GET", "/api/v1/subjects", "192.0.2.10", null).getStatus())
                .isEqualTo(200);
        assertThat(call(filter, "GET", "/api/v1/subjects", "192.0.2.10", "").getStatus())
                .isEqualTo(429);

        RateLimitFilter other = new RateLimitFilter(true, 1, 1, 60, CLOCK);
        assertThat(call(other, "GET", "/api/v1/subjects", "192.0.2.11", "lixo!!").getStatus())
                .isEqualTo(200);
        assertThat(call(other, "GET", "/api/v1/subjects", "192.0.2.11", "lixo!!").getStatus())
                .isEqualTo(429);
    }

    @Test
    void ipv6ClientsInTheSameSlash64ShareABucket() throws Exception {
        RateLimitFilter filter = new RateLimitFilter(true, 1, 1, 60, CLOCK);

        assertThat(call(filter, "GET", "/api/v1/subjects", "127.0.0.1",
                "2001:db8:abcd:1234::1").getStatus()).isEqualTo(200);
        assertThat(call(filter, "GET", "/api/v1/subjects", "127.0.0.1",
                "2001:db8:abcd:1234:ffff:ffff:ffff:ffff").getStatus()).isEqualTo(429);
        // /64 diferente: bucket independente
        assertThat(call(filter, "GET", "/api/v1/subjects", "127.0.0.1",
                "2001:db8:abcd:9999::1").getStatus()).isEqualTo(200);
    }

    @Test
    void ipv4MappedAddressesAreBucketedAsIpv4() throws Exception {
        RateLimitFilter filter = new RateLimitFilter(true, 1, 1, 60, CLOCK);

        assertThat(call(filter, "GET", "/api/v1/subjects", "127.0.0.1",
                "::ffff:203.0.113.55").getStatus()).isEqualTo(200);
        assertThat(call(filter, "GET", "/api/v1/subjects", "127.0.0.1",
                "203.0.113.55").getStatus()).isEqualTo(429);
    }

    @Test
    void forwardedHeaderCanBeIgnoredWhenNotBehindAProxy() throws Exception {
        RateLimitFilter filter = new RateLimitFilter(true, 1, 1, 60, CLOCK,
                new ClientAddressResolver(false));

        // Sem confianca no cabecalho, o peer manda: XFF nao abre buckets novos.
        assertThat(call(filter, "GET", "/api/v1/subjects", "192.0.2.20",
                "1.1.1.1").getStatus()).isEqualTo(200);
        assertThat(call(filter, "GET", "/api/v1/subjects", "192.0.2.20",
                "2.2.2.2").getStatus()).isEqualTo(429);
    }
}
