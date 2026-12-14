package com.aprender.backend.web;

import com.aprender.backend.domain.CatalogPublication;
import com.aprender.backend.repository.CatalogPublicationRepository;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.info.BuildProperties;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.HexFormat;
import java.util.function.Supplier;

/**
 * ETag e Cache-Control de conteúdo (ADR-0019). O ETag forte deriva do
 * content_checksum da última publicação bem-sucedida, do caminho pedido e de um
 * identificador de build. Com o plugin `spring-boot-maven-plugin:build-info`
 * (configurado no pom), o identificador é o timestamp do build: qualquer
 * deploy novo invalida os ETags antigos, mesmo que o formato dos DTOs mude
 * sem ninguém lembrar de incrementar uma constante. Sem o build-info
 * (testes unitários), cai em {@link #CACHE_SCHEMA_VERSION}.
 *
 * Reimportar o mesmo conteúdo não muda o ETag; conteúdo diferente muda.
 * A consulta ao checksum é memoizada por poucos segundos para não pagar uma
 * consulta por requisição.
 */
@Component
public class ContentCache {

    public static final String CACHE_CONTROL_VALUE = "public, max-age=0, must-revalidate";
    private static final String NO_PUBLICATION = "sem-publicacao";
    // Fallback usado apenas sem build-info (testes). Em produção o buildTag
    // deriva do timestamp do build (build-info), então mudar o formato dos
    // DTOs não exige lembrar de incrementar nada aqui.
    private static final int CACHE_SCHEMA_VERSION = 1;
    private static final long CHECKSUM_TTL_MILLIS = 5_000;

    private final CatalogPublicationRepository catalogPublicationRepository;
    private final String buildTag;
    private volatile ChecksumSnapshot checksumSnapshot;

    @Autowired
    public ContentCache(CatalogPublicationRepository catalogPublicationRepository,
                        ObjectProvider<BuildProperties> buildProperties) {
        this(catalogPublicationRepository, buildProperties.getIfAvailable());
    }

    /** Construtor para testes: sem build-info, cai na versão de schema fixa. */
    ContentCache(CatalogPublicationRepository catalogPublicationRepository) {
        this(catalogPublicationRepository, (BuildProperties) null);
    }

    ContentCache(CatalogPublicationRepository catalogPublicationRepository,
                 BuildProperties buildProperties) {
        this.catalogPublicationRepository = catalogPublicationRepository;
        this.buildTag = buildProperties == null || buildProperties.getTime() == null
                ? "v" + CACHE_SCHEMA_VERSION
                : "b" + buildProperties.getTime().toEpochMilli();
    }

    public <T> ResponseEntity<T> cached(String path, String ifNoneMatch, Supplier<T> bodySupplier) {
        String etag = strongEtag(path);
        if (etag.equals(ifNoneMatch)) {
            return ResponseEntity.status(HttpStatus.NOT_MODIFIED)
                    .header(HttpHeaders.ETAG, etag)
                    .header(HttpHeaders.CACHE_CONTROL, CACHE_CONTROL_VALUE)
                    .build();
        }
        return ResponseEntity.ok()
                .header(HttpHeaders.ETAG, etag)
                .header(HttpHeaders.CACHE_CONTROL, CACHE_CONTROL_VALUE)
                .body(bodySupplier.get());
    }

    String strongEtag(String path) {
        String checksum = currentChecksum();
        return "\"" + sha256Hex(
                buildTag + ":" + checksum + ":" + path).substring(0, 32) + "\"";
    }

    private String currentChecksum() {
        long now = System.currentTimeMillis();
        ChecksumSnapshot snapshot = checksumSnapshot;
        if (snapshot != null && now - snapshot.readAt < CHECKSUM_TTL_MILLIS) {
            return snapshot.checksum;
        }
        String checksum = catalogPublicationRepository
                .findFirstByStatusOrderByFinishedAtDesc("succeeded")
                .map(CatalogPublication::getContentChecksum)
                .orElse(NO_PUBLICATION);
        checksumSnapshot = new ChecksumSnapshot(checksum, now);
        return checksum;
    }

    private String sha256Hex(String value) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            return HexFormat.of().formatHex(
                    digest.digest(value.getBytes(StandardCharsets.UTF_8)));
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException("SHA-256 indisponível", e);
        }
    }

    private record ChecksumSnapshot(String checksum, long readAt) {
    }
}
