package com.aprender.contentimporter;

/**
 * Resolve a conexao JDBC do importador a partir de propriedades (-Ddb.*) ou
 * de variaveis de ambiente. APP_DB_* e o padrao usado no Render; DB_* continua
 * aceito para uso local e no docker-compose.
 */
public final class DatabaseSettings {

    public static final String DEFAULT_URL = "jdbc:postgresql://localhost:5432/aprender";

    private DatabaseSettings() {
    }

    public static String url() {
        String value = firstNonBlank(
                System.getProperty("db.url"),
                System.getenv("APP_DB_URL"),
                System.getenv("DB_URL"));
        return normalizeUrl(value == null ? DEFAULT_URL : value);
    }

    public static String user() {
        String value = firstNonBlank(
                System.getProperty("db.user"),
                System.getenv("APP_DB_USER"),
                System.getenv("DB_USERNAME"),
                "aprender");
        return value.trim();
    }

    public static String password() {
        String value = firstNonBlank(
                System.getProperty("db.pass"),
                System.getenv("APP_DB_PASSWORD"),
                System.getenv("DB_PASSWORD"));
        return value == null ? "" : value;
    }

    public static String normalizeUrl(String url) {
        if (url == null) {
            return null;
        }
        String trimmed = url.trim();
        String normalized;
        if (trimmed.startsWith("postgresql://")) {
            normalized = "jdbc:" + trimmed;
        } else if (trimmed.startsWith("postgres://")) {
            normalized = "jdbc:postgresql://" + trimmed.substring("postgres://".length());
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
