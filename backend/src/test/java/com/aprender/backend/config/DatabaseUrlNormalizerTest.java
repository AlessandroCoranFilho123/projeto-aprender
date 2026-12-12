package com.aprender.backend.config;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

class DatabaseUrlNormalizerTest {

    @Test
    void keepsJdbcUrl() {
        assertThat(DatabaseUrlNormalizer.normalize("jdbc:postgresql://localhost:5432/aprender"))
                .isEqualTo("jdbc:postgresql://localhost:5432/aprender");
    }

    @Test
    void convertsPostgresqlUri() {
        assertThat(DatabaseUrlNormalizer.normalize(
                "postgresql://user:pass@ep-cool.neon.tech/neondb?sslmode=require"))
                .isEqualTo("jdbc:postgresql://user:pass@ep-cool.neon.tech/neondb?sslmode=require");
    }

    @Test
    void convertsPostgresUri() {
        assertThat(DatabaseUrlNormalizer.normalize("postgres://user:pass@host:5432/neondb"))
                .isEqualTo("jdbc:postgresql://user:pass@host:5432/neondb");
    }

    @Test
    void trimsAndConvertsNeonChannelBinding() {
        assertThat(DatabaseUrlNormalizer.normalize(
                "  postgresql://host/db?sslmode=require&channel_binding=require  "))
                .isEqualTo("jdbc:postgresql://host/db?sslmode=require&channelBinding=require");
    }

    @Test
    void returnsNullForNull() {
        assertThat(DatabaseUrlNormalizer.normalize(null)).isNull();
    }

    @Test
    void firstNonBlankSkipsEmptyValues() {
        assertThat(DatabaseUrlNormalizer.firstNonBlank(null, "  ", "postgres://host/db"))
                .isEqualTo("postgres://host/db");
        assertThat(DatabaseUrlNormalizer.firstNonBlank(null, " ")).isNull();
    }
}
