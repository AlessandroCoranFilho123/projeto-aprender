package com.aprender.backend.support;

import io.zonky.test.db.postgres.embedded.EmbeddedPostgres;
import java.io.IOException;
import java.sql.Connection;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicInteger;
import org.springframework.test.context.DynamicPropertyRegistry;

/**
 * PostgreSQL real e efêmero para os testes de schema e API (DB-03).
 *
 * <p>Um único processo Zonky é compartilhado pela suíte; cada classe ganha um
 * banco próprio para isolar dados e permitir que as migrações rodem do zero.
 * O processo é encerrado no shutdown da JVM.</p>
 */
public final class EmbeddedPostgresSupport {

    private static final AtomicInteger DATABASE_COUNTER = new AtomicInteger();
    private static EmbeddedPostgres postgres;

    private EmbeddedPostgresSupport() {
    }

    public static synchronized EmbeddedPostgres postgres() throws IOException {
        if (postgres == null) {
            postgres = EmbeddedPostgres.builder()
                    .setRegisterShutdownHook(true)
                    .start();
        }
        return postgres;
    }

    /**
     * Cria um banco novo e registra as propriedades de conexão do contexto Spring.
     */
    public static void register(DynamicPropertyRegistry registry) {
        try {
            String jdbcUrl = createDatabase();
            registry.add("spring.datasource.url", () -> jdbcUrl);
            registry.add("spring.datasource.username", () -> "postgres");
            registry.add("spring.datasource.password", () -> "");
            registry.add("spring.datasource.driver-class-name", () -> "org.postgresql.Driver");
            registry.add("spring.flyway.enabled", () -> "true");
            registry.add("spring.jpa.hibernate.ddl-auto", () -> "validate");
        } catch (IOException | SQLException e) {
            throw new IllegalStateException("Falha ao preparar o PostgreSQL embutido", e);
        }
    }

    public static String createDatabase() throws IOException, SQLException {
        EmbeddedPostgres pg = postgres();
        String name = "aprender_test_"
                + DATABASE_COUNTER.incrementAndGet()
                + "_"
                + UUID.randomUUID().toString().replace("-", "");
        try (Connection connection = pg.getPostgresDatabase().getConnection();
             Statement statement = connection.createStatement()) {
            statement.execute("CREATE DATABASE " + name);
        }
        return pg.getJdbcUrl("postgres", name);
    }
}
