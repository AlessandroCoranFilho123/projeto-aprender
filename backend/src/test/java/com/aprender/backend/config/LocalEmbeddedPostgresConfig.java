package com.aprender.backend.config;

import io.zonky.test.db.postgres.embedded.EmbeddedPostgres;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.context.annotation.Profile;

import javax.sql.DataSource;
import java.nio.file.Path;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.regex.Pattern;

/**
 * Banco de desenvolvimento sem instalação: sobe um PostgreSQL real embutido
 * (binários Zonky) na porta 5434, com dados persistidos em .pgdata/dev.
 * Ativo apenas com o perfil "local" e quando o Zonky está no classpath
 * (o jar de produção não o inclui; no dev use `-Dspring-boot.run.testClasspath=all`).
 */
@Configuration
@Profile("local")
@ConditionalOnProperty(name = "app.embedded-postgres.enabled", havingValue = "true")
public class LocalEmbeddedPostgresConfig {

    private static final Logger log = LoggerFactory.getLogger(LocalEmbeddedPostgresConfig.class);
    private static final Pattern DATABASE_NAME = Pattern.compile("^[a-z_][a-z0-9_]*$");

    @Bean(destroyMethod = "close")
    public EmbeddedPostgres embeddedPostgres(
            @Value("${app.embedded-postgres.port:5434}") int port,
            @Value("${app.embedded-postgres.data-dir:.pgdata/dev}") String dataDir) throws Exception {
        Path dir = Path.of(dataDir).toAbsolutePath();
        EmbeddedPostgres pg = EmbeddedPostgres.builder()
                .setPort(port)
                .setDataDirectory(dir)
                .setCleanDataDirectory(false)
                .start();
        ensureDatabase(pg, "aprender");
        log.info("PostgreSQL embutido iniciado na porta {} (dados em {})", port, dir);
        return pg;
    }

    @Bean
    @Primary
    public DataSource dataSource(EmbeddedPostgres pg) {
        return pg.getDatabase("postgres", "aprender");
    }

    private void ensureDatabase(EmbeddedPostgres pg, String dbName) throws Exception {
        assertValidDatabaseName(dbName);
        String quotedName = '"' + dbName + '"';
        try (Connection c = pg.getPostgresDatabase().getConnection();
             PreparedStatement exists = c.prepareStatement(
                     "select 1 from pg_database where datname = ?");
             Statement st = c.createStatement()) {
            exists.setString(1, dbName);
            try (ResultSet rs = exists.executeQuery()) {
                if (!rs.next()) {
                    st.execute("create database " + quotedName);
                    log.info("Banco '{}' criado", dbName);
                }
            }
        }
    }

    /**
     * O nome do banco local e constante hoje, mas validar e citar o
     * identificador evita SQL fragil se o valor virar configuracao (SEC-06).
     */
    static void assertValidDatabaseName(String dbName) {
        if (dbName == null || !DATABASE_NAME.matcher(dbName).matches()) {
            throw new IllegalArgumentException("Nome de banco invalido: " + dbName);
        }
    }
}
