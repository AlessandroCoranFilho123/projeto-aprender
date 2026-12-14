package com.aprender.backend.web;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.Clock;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

/**
 * Limite de uso por IP para a API publica (SEC-01). A chave do limite e a
 * ultima entrada de {@code X-Forwarded-For} (a que o proxy mais proximo da
 * aplicacao acrescenta em producao), ou o peer TCP quando o cabecalho nao
 * existe. Entradas anteriores ao proxy sao ignoradas: um cliente pode
 * falsifica-las, nao a ultima. A resolucao e feita aqui, sem depender de
 * como o container trata o cabecalho. Desligar com
 * {@code app.rate-limit.trust-forwarded-for=false} quando a aplicacao estiver
 * exposta diretamente.
 *
 * <p>As tentativas de resposta tem um limite mais restrito que as leituras.
 * A janela e fixa e reinicia a cada {@code windowSeconds}. O estado fica em
 * memoria: suficiente para uma instancia; com varias instancias, o limite
 * precisa ser compartilhado (proxy/CDN ou store distribuido).</p>
 */
@Component
@Order(Ordered.HIGHEST_PRECEDENCE + 10)
public class RateLimitFilter extends OncePerRequestFilter {

    private static final Logger log = LoggerFactory.getLogger(RateLimitFilter.class);
    private static final String ATTEMPT_SUFFIX = "/attempt";
    private static final int MAX_TRACKED_CLIENTS = 10_000;

    private final boolean enabled;
    private final int requestsPerWindow;
    private final int attemptsPerWindow;
    private final long windowMillis;
    private final Clock clock;
    private final ClientAddressResolver clientAddress;
    private final Map<String, Window> windows = new ConcurrentHashMap<>();
    // Varredura de expirados no máximo uma vez por janela; sem isto, com o
    // mapa cheio cada requisicao pagaria O(n).
    private long lastSweepAt = 0;

    @Autowired
    public RateLimitFilter(
            @Value("${app.rate-limit.enabled:true}") boolean enabled,
            @Value("${app.rate-limit.requests-per-window:300}") int requestsPerWindow,
            @Value("${app.rate-limit.attempts-per-window:30}") int attemptsPerWindow,
            @Value("${app.rate-limit.window-seconds:60}") long windowSeconds,
            @Value("${app.rate-limit.trust-forwarded-for:true}") boolean trustForwardedFor) {
        this(enabled, requestsPerWindow, attemptsPerWindow, windowSeconds, Clock.systemUTC(),
                new ClientAddressResolver(trustForwardedFor));
    }

    RateLimitFilter(boolean enabled, int requestsPerWindow, int attemptsPerWindow,
            long windowSeconds, Clock clock) {
        this(enabled, requestsPerWindow, attemptsPerWindow, windowSeconds, clock,
                new ClientAddressResolver(true));
    }

    RateLimitFilter(boolean enabled, int requestsPerWindow, int attemptsPerWindow,
            long windowSeconds, Clock clock, ClientAddressResolver clientAddress) {
        this.enabled = enabled;
        this.requestsPerWindow = Math.max(1, requestsPerWindow);
        this.attemptsPerWindow = Math.max(1, attemptsPerWindow);
        this.windowMillis = Math.max(1, windowSeconds) * 1000;
        this.clock = clock;
        this.clientAddress = clientAddress;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
            FilterChain filterChain) throws ServletException, IOException {
        if (!enabled || !request.getRequestURI().startsWith("/api/")) {
            filterChain.doFilter(request, response);
            return;
        }
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            filterChain.doFilter(request, response);
            return;
        }

        boolean attempt = isAttempt(request);
        int limit = attempt ? attemptsPerWindow : requestsPerWindow;
        String category = attempt ? "attempt" : "read";
        String key = clientAddress.resolve(
                request.getRemoteAddr(), request.getHeader("X-Forwarded-For")) + ":" + category;

        long now = clock.millis();
        evictExpired(now);
        Window window = windows.computeIfAbsent(key, ignored -> new Window(now));
        int used = window.increment(now, windowMillis);
        int remaining = Math.max(0, limit - used);

        response.setHeader("X-RateLimit-Limit", Integer.toString(limit));
        response.setHeader("X-RateLimit-Remaining", Integer.toString(remaining));

        if (used > limit) {
            long retryAfter = window.retryAfterSeconds(now, windowMillis);
            response.setStatus(HttpStatus.TOO_MANY_REQUESTS.value());
            response.setHeader(HttpHeaders.RETRY_AFTER, Long.toString(retryAfter));
            response.setContentType(MediaType.APPLICATION_PROBLEM_JSON_VALUE + ";charset=UTF-8");
            response.setCharacterEncoding(StandardCharsets.UTF_8.name());
            byte[] payload = rateLimitedBody(request.getRequestURI())
                    .getBytes(StandardCharsets.UTF_8);
            response.setContentLength(payload.length);
            response.getOutputStream().write(payload);
            // Log sem IP ou corpo: apenas o suficiente para operar o limite.
            log.warn("rate_limit_exceeded category={} method={} path={} limit={} windowSeconds={}",
                    category, request.getMethod(), request.getRequestURI(), limit,
                    windowMillis / 1000);
            return;
        }

        filterChain.doFilter(request, response);
    }

    private static String rateLimitedBody(String requestUri) {
        String instance = escapeJson(requestUri == null ? "/" : requestUri);
        return "{\"type\":\"urn:aprender:problem:RATE_LIMITED\","
                + "\"title\":\"Muitas requisições\","
                + "\"status\":429,"
                + "\"detail\":\"Limite de requisições atingido. Tente novamente em instantes.\","
                + "\"instance\":\"" + instance + "\","
                + "\"code\":\"RATE_LIMITED\"}";
    }

    private static String escapeJson(String value) {
        return value.replace("\\", "\\\\").replace("\"", "\\\"");
    }

    private static boolean isAttempt(HttpServletRequest request) {
        return "POST".equalsIgnoreCase(request.getMethod())
                && request.getRequestURI().endsWith(ATTEMPT_SUFFIX);
    }

    private void evictExpired(long now) {
        if (windows.size() < MAX_TRACKED_CLIENTS) {
            return;
        }
        if (now - lastSweepAt < windowMillis) {
            // Varredura recente: se o mapa continuar cheio, remove o mais antigo.
            if (windows.size() >= MAX_TRACKED_CLIENTS) {
                evictOldest();
            }
            return;
        }
        lastSweepAt = now;
        windows.entrySet().removeIf(entry -> entry.getValue().isExpired(now, windowMillis));
        if (windows.size() >= MAX_TRACKED_CLIENTS) {
            evictOldest();
        }
    }

    private void evictOldest() {
        String oldestKey = null;
        long oldestStart = Long.MAX_VALUE;
        for (Map.Entry<String, Window> entry : windows.entrySet()) {
            long start = entry.getValue().windowStart();
            if (start < oldestStart) {
                oldestStart = start;
                oldestKey = entry.getKey();
            }
        }
        if (oldestKey != null) {
            windows.remove(oldestKey);
        }
    }

    private static final class Window {
        private long start;
        private final AtomicInteger count = new AtomicInteger();

        private Window(long start) {
            this.start = start;
        }

        private int increment(long now, long windowMillis) {
            synchronized (this) {
                if (now - start >= windowMillis) {
                    start = now;
                    count.set(0);
                }
            }
            return count.incrementAndGet();
        }

        private long retryAfterSeconds(long now, long windowMillis) {
            synchronized (this) {
                long remaining = windowMillis - (now - start);
                return Math.max(1, (remaining + 999) / 1000);
            }
        }

        private boolean isExpired(long now, long windowMillis) {
            synchronized (this) {
                return now - start >= windowMillis;
            }
        }

        private long windowStart() {
            synchronized (this) {
                return start;
            }
        }
    }
}
