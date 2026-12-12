package com.aprender.backend.config;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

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
}
