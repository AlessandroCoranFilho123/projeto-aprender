package com.aprender.backend.web;

import java.io.IOException;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

/**
 * Registro minimo de eventos de API (SEC-04): metodo, rota, status e duracao
 * para respostas de erro ou requisicoes lentas. Nao registra corpo, query
 * string, IP ou cabecalhos, evitando PII e segredos. O healthcheck fica de
 * fora para nao poluir o log do Render.
 */
@Component
@Order(Ordered.LOWEST_PRECEDENCE - 10)
public class ApiRequestLoggingFilter extends OncePerRequestFilter {

    private static final Logger log = LoggerFactory.getLogger(ApiRequestLoggingFilter.class);
    private static final long SLOW_REQUEST_MILLIS = 1_000;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
            FilterChain filterChain) throws ServletException, IOException {
        long start = System.nanoTime();
        try {
            filterChain.doFilter(request, response);
        } finally {
            String path = request.getRequestURI();
            long durationMillis = (System.nanoTime() - start) / 1_000_000;
            if (shouldLog(path, response.getStatus(), durationMillis)) {
                log.warn("api_request method={} path={} status={} durationMs={}",
                        request.getMethod(), path, response.getStatus(), durationMillis);
            }
        }
    }

    static boolean shouldLog(String path, int status, long durationMillis) {
        if (path == null || !path.startsWith("/api/") || isHealth(path)) {
            return false;
        }
        return status >= 400 || durationMillis >= SLOW_REQUEST_MILLIS;
    }

    private static boolean isHealth(String path) {
        return path.equals("/api/health") || path.equals("/api/v1/health");
    }
}
