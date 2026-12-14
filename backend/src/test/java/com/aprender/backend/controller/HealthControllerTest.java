package com.aprender.backend.controller;

import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClient;
import org.springframework.test.context.ActiveProfiles;

@ActiveProfiles("test")
@SpringBootTest(
        webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT,
        properties = "app.cors.allowed-origins=https://projeto-aprender-phi.vercel.app/")
class HealthControllerTest {

    @LocalServerPort
    private int port;

    private RestClient client() {
        return RestClient.create("http://localhost:" + port);
    }

    @Test
    void healthReturnsUp() {
        Map<?, ?> body = client().get().uri("/api/health").retrieve().body(Map.class);
        assertThat(body).isNotNull();
        assertThat(body.get("status")).isEqualTo("UP");
    }

    @Test
    void versionedHealthReturnsUp() {
        Map<?, ?> body = client().get().uri("/api/v1/health").retrieve().body(Map.class);
        assertThat(body).isNotNull();
        assertThat(body.get("status")).isEqualTo("UP");
    }

    @Test
    void helloEndpointWasRemoved() {
        HttpClientErrorException error = org.junit.jupiter.api.Assertions.assertThrows(
                HttpClientErrorException.NotFound.class,
                () -> client().get().uri("/api/v1/hello").retrieve().toBodilessEntity());

        assertThat(error.getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND);
        assertThat(error.getResponseBodyAsString()).contains("\"code\":\"NOT_FOUND\"");
        assertThat(error.getResponseHeaders().getContentType())
                .isEqualTo(MediaType.APPLICATION_PROBLEM_JSON);
    }

    @Test
    void corsAllowsOriginConfiguredWithTrailingSlash() {
        ResponseEntity<Void> response = client()
                .method(HttpMethod.OPTIONS)
                .uri("/api/health")
                .header(HttpHeaders.ORIGIN, "https://projeto-aprender-phi.vercel.app")
                .header(HttpHeaders.ACCESS_CONTROL_REQUEST_METHOD, "GET")
                .retrieve()
                .toBodilessEntity();

        assertThat(response.getStatusCode().is2xxSuccessful()).isTrue();
        assertThat(response.getHeaders().getAccessControlAllowOrigin())
                .isEqualTo("https://projeto-aprender-phi.vercel.app");
    }

    @Test
    void corsAllowsActualRequestsAndExposesRateLimitHeaders() {
        ResponseEntity<String> response = client()
                .get()
                .uri("/api/v1/health")
                .header(HttpHeaders.ORIGIN, "https://projeto-aprender-phi.vercel.app")
                .retrieve()
                .toEntity(String.class);

        assertThat(response.getStatusCode().is2xxSuccessful()).isTrue();
        assertThat(response.getHeaders().getAccessControlAllowOrigin())
                .isEqualTo("https://projeto-aprender-phi.vercel.app");
        assertThat(response.getHeaders().getAccessControlExposeHeaders())
                .contains("Retry-After", "X-RateLimit-Limit", "X-RateLimit-Remaining");
    }

    @Test
    void unknownPathReturnsProblemJsonNotInternalError() {
        HttpClientErrorException error = org.junit.jupiter.api.Assertions.assertThrows(
                HttpClientErrorException.NotFound.class,
                () -> client().get().uri("/api/v1/rota-que-nao-existe").retrieve().toBodilessEntity());

        assertThat(error.getResponseHeaders().getContentType())
                .isEqualTo(MediaType.APPLICATION_PROBLEM_JSON);
        assertThat(error.getResponseBodyAsString()).contains("\"code\":\"NOT_FOUND\"");
    }

    @Test
    void methodNotAllowedReturns405NotInternalError() {
        HttpClientErrorException error = org.junit.jupiter.api.Assertions.assertThrows(
                HttpClientErrorException.MethodNotAllowed.class,
                () -> client().post()
                        .uri("/api/v1/health")
                        .contentType(MediaType.APPLICATION_JSON)
                        .body("{}")
                        .retrieve()
                        .toBodilessEntity());

        assertThat(error.getResponseHeaders().getContentType())
                .isEqualTo(MediaType.APPLICATION_PROBLEM_JSON);
        assertThat(error.getResponseBodyAsString()).contains("\"code\":\"METHOD_NOT_ALLOWED\"");
    }
}
