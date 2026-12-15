package com.aprender.backend;

import com.aprender.backend.domain.ContentNode;
import com.aprender.backend.domain.Skill;
import com.aprender.backend.repository.ContentNodeRepository;
import com.aprender.backend.repository.SkillRepository;
import com.aprender.backend.support.EmbeddedPostgresSupport;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.core.env.ConfigurableEnvironment;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.mock.env.MockPropertySource;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.OffsetDateTime;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Readiness do catálogo (ADR-0016, itens 3 e 4): /actuator/health/readiness só
 * sobe com publicação succeeded, catálogo não vazio e — quando esperado —
 * checksum exato da publicação promovida. Cada classe ganha um banco novo
 * (EmbeddedPostgresSupport), então o cenário "instância sem publicação" é
 * determinístico. O liveness simples (/api/v1/health) permanece UP sempre.
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class CatalogReadinessIntegrationTest {

    private static final String CHECKSUM_A = "a".repeat(64);
    private static final String CHECKSUM_B = "b".repeat(64);
    private static final String PROPERTY_SOURCE_NAME = "catalog-readiness-test";

    @DynamicPropertySource
    static void postgresProperties(DynamicPropertyRegistry registry) {
        EmbeddedPostgresSupport.register(registry);
    }

    @LocalServerPort
    private int port;

    @Autowired
    private JdbcTemplate jdbcTemplate;
    @Autowired
    private ContentNodeRepository contentNodeRepository;
    @Autowired
    private SkillRepository skillRepository;
    @Autowired
    private ConfigurableEnvironment environment;

    private final HttpClient http = HttpClient.newHttpClient();

    @Test
    void readinessFollowsCatalogPublications() throws Exception {
        // 1. Instância sem publicação: DOWN (não é promovida).
        assertReadiness(503);

        // 2. Publicação failed isolada não vale.
        savePublication("failed", CHECKSUM_A);
        assertReadiness(503);

        // 3. Publicação succeeded mas catálogo vazio: DOWN.
        savePublication("succeeded", CHECKSUM_A);
        assertReadiness(503);

        // 4. Catálogo com subject e skill: UP.
        UUID subjectId = UUID.randomUUID();
        contentNodeRepository.save(new ContentNode(
                subjectId, null, "subject", "Fundamentos",
                "fundamentos-readiness-" + subjectId, "mathematics", 1));
        skillRepository.save(new Skill(
                UUID.randomUUID(), subjectId, "readiness-skill",
                "Skill de teste", null, 101));
        assertReadiness(200);

        // 5. Checksum esperado divergente: DOWN; igual: UP; ausente: UP.
        setExpectedChecksum(CHECKSUM_B);
        assertReadiness(503);
        setExpectedChecksum(CHECKSUM_A);
        assertReadiness(200);
        clearExpectedChecksum();
        assertReadiness(200);

        // 6. Liveness simples permanece UP (o Render continua usando este).
        HttpResponse<String> liveness = http.send(
                HttpRequest.newBuilder(URI.create("http://localhost:" + port + "/api/v1/health"))
                        .GET().build(),
                HttpResponse.BodyHandlers.ofString());
        assertThat(liveness.statusCode()).isEqualTo(200);
        assertThat(liveness.body()).contains("UP");
    }

    private void assertReadiness(int expectedStatus) throws Exception {
        HttpResponse<String> response = http.send(
                HttpRequest.newBuilder(
                        URI.create("http://localhost:" + port + "/actuator/health/readiness"))
                        .GET().build(),
                HttpResponse.BodyHandlers.ofString());
        assertThat(response.statusCode())
                .withFailMessage("readiness inesperada: %s (corpo: %s)",
                        response.statusCode(), response.body())
                .isEqualTo(expectedStatus);
    }

    private void savePublication(String status, String checksum) {
        OffsetDateTime now = OffsetDateTime.now();
        jdbcTemplate.update(
                "INSERT INTO catalog_publication "
                        + "(id, status, git_commit, content_checksum, started_at, finished_at) "
                        + "VALUES (?, ?, ?, ?, ?, ?)",
                UUID.randomUUID(), status, "test-commit", checksum,
                now.minusMinutes(1), now);
    }

    private void setExpectedChecksum(String checksum) {
        MockPropertySource source = new MockPropertySource(PROPERTY_SOURCE_NAME)
                .withProperty("app.content.expected-checksum", checksum);
        environment.getPropertySources().addFirst(source);
    }

    private void clearExpectedChecksum() {
        environment.getPropertySources().remove(PROPERTY_SOURCE_NAME);
    }
}