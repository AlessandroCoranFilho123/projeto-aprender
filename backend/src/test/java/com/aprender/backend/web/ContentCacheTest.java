package com.aprender.backend.web;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import com.aprender.backend.domain.CatalogPublication;
import com.aprender.backend.repository.CatalogPublicationRepository;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;

class ContentCacheTest {

    @Test
    void etagIsStablePerPathAndChecksumAndChangesWithThePublication() {
        CatalogPublicationRepository repository = mock(CatalogPublicationRepository.class);
        ContentCache cache = new ContentCache(repository);

        CatalogPublication publication = mock(CatalogPublication.class);
        when(publication.getContentChecksum()).thenReturn("checksum-a");
        when(repository.findFirstByStatusOrderByFinishedAtDesc("succeeded"))
                .thenReturn(Optional.of(publication));

        String first = cache.strongEtag("/api/v1/subjects");
        String second = cache.strongEtag("/api/v1/subjects");
        String otherPath = cache.strongEtag("/api/v1/subjects/fundamentos/skills");

        assertThat(first).isEqualTo(second).startsWith("\"").endsWith("\"");
        assertThat(otherPath).isNotEqualTo(first);

        when(publication.getContentChecksum()).thenReturn("checksum-b");
        assertThat(cache.strongEtag("/api/v1/subjects")).isNotEqualTo(first);
    }

    @Test
    void matchingIfNoneMatchReturns304WithoutBody() {
        CatalogPublicationRepository repository = mock(CatalogPublicationRepository.class);
        when(repository.findFirstByStatusOrderByFinishedAtDesc("succeeded"))
                .thenReturn(Optional.empty());
        ContentCache cache = new ContentCache(repository);

        String etag = cache.strongEtag("/api/v1/subjects");
        ResponseEntity<String> notModified = cache.cached(
                "/api/v1/subjects", etag, "corpo");

        assertThat(notModified.getStatusCode().value()).isEqualTo(304);
        assertThat(notModified.getBody()).isNull();
        assertThat(notModified.getHeaders().getETag()).isEqualTo(etag);
        assertThat(notModified.getHeaders().getCacheControl())
                .isEqualTo(ContentCache.CACHE_CONTROL_VALUE);
    }

    @Test
    void nonMatchingIfNoneMatchReturns200WithBodyAndHeaders() {
        CatalogPublicationRepository repository = mock(CatalogPublicationRepository.class);
        when(repository.findFirstByStatusOrderByFinishedAtDesc("succeeded"))
                .thenReturn(Optional.empty());
        ContentCache cache = new ContentCache(repository);

        ResponseEntity<String> ok = cache.cached("/api/v1/subjects", "\"outro\"", "corpo");

        assertThat(ok.getStatusCode().value()).isEqualTo(200);
        assertThat(ok.getBody()).isEqualTo("corpo");
        assertThat(ok.getHeaders().getFirst(HttpHeaders.ETAG)).isNotBlank();
        assertThat(ok.getHeaders().getCacheControl())
                .isEqualTo(ContentCache.CACHE_CONTROL_VALUE);
    }
}
