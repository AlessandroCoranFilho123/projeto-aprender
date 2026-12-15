package com.aprender.backend.config;

import com.aprender.backend.domain.CatalogPublication;
import com.aprender.backend.repository.CatalogPublicationRepository;
import com.aprender.backend.repository.ContentNodeRepository;
import com.aprender.backend.repository.SkillRepository;
import org.springframework.boot.health.contributor.Health;
import org.springframework.boot.health.contributor.HealthIndicator;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Component;

import java.util.Optional;

/**
 * Readiness do catálogo (ADR-0016). Fica {@code UP} somente quando existe
 * publicação {@code succeeded} em {@code catalog_publication}, o catálogo tem
 * subjects e skills e — se {@code app.content.expected-checksum} estiver
 * definido — a publicação {@code succeeded} mais recente carrega exatamente
 * aquele checksum (a instância então serve o snapshot promovido pelo release).
 *
 * <p>Detalhes da checagem não são expostos publicamente
 * ({@code show-details=never}); o liveness simples permanece em
 * {@code /api/v1/health}. Uma importação que falha não derruba a instância que
 * já serve o catálogo anterior: a transação sofre rollback e a publicação boa
 * continua valendo.</p>
 */
@Component("catalog")
public class CatalogHealthIndicator implements HealthIndicator {

    static final String EXPECTED_CHECKSUM_PROPERTY = "app.content.expected-checksum";

    private static final String STATUS_SUCCEEDED = "succeeded";
    private static final String TYPE_SUBJECT = "subject";

    private final CatalogPublicationRepository publications;
    private final ContentNodeRepository contentNodes;
    private final SkillRepository skills;
    private final Environment environment;

    public CatalogHealthIndicator(CatalogPublicationRepository publications,
            ContentNodeRepository contentNodes, SkillRepository skills,
            Environment environment) {
        this.publications = publications;
        this.contentNodes = contentNodes;
        this.skills = skills;
        this.environment = environment;
    }

    @Override
    public Health health() {
        try {
            Optional<CatalogPublication> latest =
                    publications.findFirstByStatusOrderByFinishedAtDesc(STATUS_SUCCEEDED);
            if (latest.isEmpty()) {
                return Health.down().build();
            }
            if (!checksumMatches(latest.get())) {
                return Health.down().build();
            }
            boolean catalogHasContent =
                    contentNodes.countByType(TYPE_SUBJECT) > 0 && skills.count() > 0;
            return catalogHasContent ? Health.up().build() : Health.down().build();
        } catch (RuntimeException e) {
            // Banco indisponível ou consulta falhou: a instância não está pronta.
            // O erro não vaza para o payload (show-details=never).
            return Health.down().build();
        }
    }

    private boolean checksumMatches(CatalogPublication publication) {
        String expected = trimToEmpty(environment.getProperty(EXPECTED_CHECKSUM_PROPERTY));
        if (expected.isEmpty()) {
            return true;
        }
        return expected.equals(trimToEmpty(publication.getContentChecksum()));
    }

    private static String trimToEmpty(String value) {
        return value == null ? "" : value.trim();
    }
}