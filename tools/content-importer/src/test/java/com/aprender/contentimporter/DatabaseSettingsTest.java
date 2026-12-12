package com.aprender.contentimporter;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import org.junit.jupiter.api.Test;

class DatabaseSettingsTest {

    @Test
    void keepsJdbcUrl() {
        assertEquals("jdbc:postgresql://localhost:5432/aprender",
                DatabaseSettings.normalizeUrl("jdbc:postgresql://localhost:5432/aprender"));
    }

    @Test
    void convertsPostgresqlUriFromNeon() {
        assertEquals("jdbc:postgresql://user:pass@ep-cool.neon.tech/neondb?sslmode=require",
                DatabaseSettings.normalizeUrl(
                        "postgresql://user:pass@ep-cool.neon.tech/neondb?sslmode=require"));
    }

    @Test
    void convertsPostgresUriAndChannelBinding() {
        assertEquals("jdbc:postgresql://user:pass@host:5432/neondb?sslmode=require&channelBinding=require",
                DatabaseSettings.normalizeUrl(
                        "postgres://user:pass@host:5432/neondb?sslmode=require&channel_binding=require"));
    }

    @Test
    void firstNonBlankSkipsNullAndBlank() {
        assertEquals("value", DatabaseSettings.firstNonBlank(null, "  ", "value"));
        assertNull(DatabaseSettings.firstNonBlank(null, " "));
    }
}
