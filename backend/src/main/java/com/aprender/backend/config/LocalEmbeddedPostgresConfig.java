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
import java.sql.ResultSet;
import java.sql.Statement;

/**
 * Banco de desenvolvimento sem instalação: sobe um PostgreSQL real embutido
 * (binários Zonky) na porta 5433, com dados persistidos em .pgdata/dev.
 * Ativo apenas com o perfil "local".
 */
@Configuration
@Profile("local")
@ConditionalOnProperty(name = "app.embedded-postgres.enabled", havingValue = "true")
public class LocalEmbeddedPostgresConfig {

    private static final Logger log = LoggerFactory.getLogger(LocalEmbeddedPostgresConfig.class);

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
        try (Connection c = pg.getPostgresDatabase().getConnection();
             Statement st = c.createStatement()) {
            try (ResultSet rs = st.executeQuery(
                    "select 1 from pg_database where datname = '" + dbName + "'")) {
                if (!rs.next()) {
                    st.execute("create database " + dbName);
                    log.info("Banco '{}' criado", dbName);
                }
            }
        }
    }
}
