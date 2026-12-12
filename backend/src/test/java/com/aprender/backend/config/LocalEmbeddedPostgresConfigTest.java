package com.aprender.backend.config;

import static org.assertj.core.api.Assertions.assertThatCode;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import org.junit.jupiter.api.Test;

class LocalEmbeddedPostgresConfigTest {

    @Test
    void acceptsSimpleIdentifier() {
        assertThatCode(() -> LocalEmbeddedPostgresConfig.assertValidDatabaseName("aprender"))
                .doesNotThrowAnyException();
    }

    @Test
    void rejectsInjectionAttemptsAndUnexpectedNames() {
        assertThatThrownBy(() -> LocalEmbeddedPostgresConfig.assertValidDatabaseName(
                "aprender\"; drop database postgres; --"))
                .isInstanceOf(IllegalArgumentException.class);
        assertThatThrownBy(() -> LocalEmbeddedPostgresConfig.assertValidDatabaseName("Aprender"))
                .isInstanceOf(IllegalArgumentException.class);
        assertThatThrownBy(() -> LocalEmbeddedPostgresConfig.assertValidDatabaseName(null))
                .isInstanceOf(IllegalArgumentException.class);
    }
}
