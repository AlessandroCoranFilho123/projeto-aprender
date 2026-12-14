package com.aprender.backend.web;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.aprender.backend.domain.CatalogPublication;
import com.aprender.backend.repository.CatalogPublicationRepository;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicInteger;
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

        ContentCache fresh = new ContentCache(repository);
        when(publication.getContentChecksum()).thenReturn("checksum-b");
        assertThat(fresh.strongEtag("/api/v1/subjects")).isNotEqualTo(first);
    }

    @Test
    void buildInfoChangesTheEtagAcrossDeploys() {
        CatalogPublicationRepository repository = mock(CatalogPublicationRepository.class);
        CatalogPublication publication = mock(CatalogPublication.class);
        when(publication.getContentChecksum()).thenReturn("checksum-a");
        when(repository.findFirstByStatusOrderByFinishedAtDesc("succeeded"))
                .thenReturn(Optional.of(publication));

        java.util.Properties a = new java.util.Properties();
        a.setProperty("time", "1700000000000");
        java.util.Properties b = new java.util.Properties();
        b.setProperty("time", "1700000001000");

        ContentCache first = new ContentCache(repository, new org.springframework.boot.info.BuildProperties(a));
        ContentCache second = new ContentCache(repository, new org.springframework.boot.info.BuildProperties(b));

        assertThat(first.strongEtag("/api/v1/subjects"))
                .isNotEqualTo(second.strongEtag("/api/v1/subjects"));
    }

    @Test
    void checksumLookupIsMemoizedForAFewSeconds() {
        CatalogPublicationRepository repository = mock(CatalogPublicationRepository.class);
        CatalogPublication publication = mock(CatalogPublication.class);
        when(publication.getContentChecksum()).thenReturn("checksum-a");
        when(repository.findFirstByStatusOrderByFinishedAtDesc("succeeded"))
                .thenReturn(Optional.of(publication));

        ContentCache cache = new ContentCache(repository);
        cache.strongEtag("/api/v1/subjects");
        cache.strongEtag("/api/v1/subjects");
        cache.strongEtag("/api/v1/roadmap");

        // Uma única consulta ao banco dentro da janela de memoização.
        verify(repository, org.mockito.Mockito.times(1))
                .findFirstByStatusOrderByFinishedAtDesc("succeeded");
    }

    @Test
    void matchingIfNoneMatchReturns304WithoutBuildingTheBody() {
        CatalogPublicationRepository repository = mock(CatalogPublicationRepository.class);
        when(repository.findFirstByStatusOrderByFinishedAtDesc("succeeded"))
                .thenReturn(Optional.empty());
        ContentCache cache = new ContentCache(repository);

        String etag = cache.strongEtag("/api/v1/subjects");
        AtomicInteger builds = new AtomicInteger();
        ResponseEntity<String> notModified = cache.cached(
                "/api/v1/subjects",
                etag,
                () -> {
                    builds.incrementAndGet();
                    return "corpo";
                });

        assertThat(notModified.getStatusCode().value()).isEqualTo(304);
        assertThat(notModified.getBody()).isNull();
        assertThat(notModified.getHeaders().getETag()).isEqualTo(etag);
        assertThat(notModified.getHeaders().getCacheControl())
                .isEqualTo(ContentCache.CACHE_CONTROL_VALUE);
        assertThat(builds.get()).isZero();
    }

    @Test
    void nonMatchingIfNoneMatchReturns200WithBodyAndHeaders() {
        CatalogPublicationRepository repository = mock(CatalogPublicationRepository.class);
        when(repository.findFirstByStatusOrderByFinishedAtDesc("succeeded"))
                .thenReturn(Optional.empty());
        ContentCache cache = new ContentCache(repository);

        ResponseEntity<String> ok = cache.cached(
                "/api/v1/subjects", "\"outro\"", () -> "corpo");

        assertThat(ok.getStatusCode().value()).isEqualTo(200);
        assertThat(ok.getBody()).isEqualTo("corpo");
        assertThat(ok.getHeaders().getFirst(HttpHeaders.ETAG)).isNotBlank();
        assertThat(ok.getHeaders().getCacheControl())
                .isEqualTo(ContentCache.CACHE_CONTROL_VALUE);
    }
}
