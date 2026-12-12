package com.aprender.backend.config;

/**
 * Normaliza a URL do banco recebida por ambiente. O Render/Neon costuma
 * fornecer "postgresql://..." (URI do libpq), mas o driver JDBC exige o
 * prefixo "jdbc:postgresql://".
 */
public final class DatabaseUrlNormalizer {

    private static final String JDBC_PREFIX = "jdbc:postgresql://";
    private static final String POSTGRESQL_PREFIX = "postgresql://";
    private static final String POSTGRES_PREFIX = "postgres://";

    private DatabaseUrlNormalizer() {
    }

    /**
     * Aplica a URL de APP_DB_URL/DB_URL como propriedade do Spring antes do
     * contexto subir, para aceitar tanto o formato JDBC quanto o do Neon.
     */
    public static void applyEnvironmentOverride() {
        String url = firstNonBlank(System.getenv("APP_DB_URL"), System.getenv("DB_URL"));
        if (url != null) {
            System.setProperty("spring.datasource.url", normalize(url));
        }
    }

    public static String normalize(String url) {
        if (url == null) {
            return null;
        }
        String trimmed = url.trim();
        String normalized;
        if (trimmed.startsWith(POSTGRESQL_PREFIX)) {
            normalized = "jdbc:" + trimmed;
        } else if (trimmed.startsWith(POSTGRES_PREFIX)) {
            normalized = JDBC_PREFIX + trimmed.substring(POSTGRES_PREFIX.length());
        } else {
            normalized = trimmed;
        }
        // O driver JDBC usa channelBinding; o Neon tambem oferece a variante libpq.
        return normalized.replace("channel_binding=", "channelBinding=");
    }

    static String firstNonBlank(String... values) {
        for (String value : values) {
            if (value != null && !value.isBlank()) {
                return value;
            }
        }
        return null;
    }
}
