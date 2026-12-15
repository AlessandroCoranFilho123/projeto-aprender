package com.aprender.backend.web;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

class ApiRequestLoggingFilterTest {

    @Test
    void logsErrorsAndSlowRequestsButNotHealthOrSuccess() {
        assertThat(ApiRequestLoggingFilter.shouldLog("/api/v1/subjects", 200, 100)).isFalse();
        assertThat(ApiRequestLoggingFilter.shouldLog("/api/v1/subjects", 404, 100)).isTrue();
        assertThat(ApiRequestLoggingFilter.shouldLog("/api/v1/subjects", 200, 1_000)).isTrue();
        assertThat(ApiRequestLoggingFilter.shouldLog("/api/health", 500, 500)).isFalse();
        assertThat(ApiRequestLoggingFilter.shouldLog("/api/v1/health", 500, 500)).isFalse();
        assertThat(ApiRequestLoggingFilter.shouldLog("/index.html", 500, 500)).isFalse();
    }
}
