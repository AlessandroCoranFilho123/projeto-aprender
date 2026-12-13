package com.aprender.backend.web;

import com.aprender.backend.domain.CatalogPublication;
import com.aprender.backend.repository.CatalogPublicationRepository;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.HexFormat;

/**
 * ETag e Cache-Control de conteúdo (ADR-0019). O ETag forte deriva do
 * content_checksum da última publicação bem-sucedida e do caminho pedido:
 * reimportar o mesmo conteúdo não muda o ETag; conteúdo diferente muda.
 */
@Component
public class ContentCache {

    public static final String CACHE_CONTROL_VALUE = "public, max-age=0, must-revalidate";
    private static final String NO_PUBLICATION = "sem-publicacao";

    private final CatalogPublicationRepository catalogPublicationRepository;

    public ContentCache(CatalogPublicationRepository catalogPublicationRepository) {
        this.catalogPublicationRepository = catalogPublicationRepository;
    }

    public <T> ResponseEntity<T> cached(String path, String ifNoneMatch, T body) {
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
                .body(body);
    }

    String strongEtag(String path) {
        String checksum = catalogPublicationRepository
                .findFirstByStatusOrderByFinishedAtDesc("succeeded")
                .map(CatalogPublication::getContentChecksum)
                .orElse(NO_PUBLICATION);
        return "\"" + sha256Hex(checksum + ":" + path).substring(0, 32) + "\"";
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
}
