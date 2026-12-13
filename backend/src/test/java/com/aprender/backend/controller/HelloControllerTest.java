package com.aprender.backend.controller;

import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.RestClient;

@SpringBootTest(
        webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT,
        properties = "app.cors.allowed-origins=https://projeto-aprender-phi.vercel.app/")
class HelloControllerTest {

    @LocalServerPort
    private int port;

    private RestClient client() {
        return RestClient.create("http://localhost:" + port);
    }

    @Test
    void helloReturnsMessage() {
        Map<?, ?> body = client().get().uri("/api/v1/hello").retrieve().body(Map.class);
        assertThat(body).isNotNull();
        assertThat(body.get("message")).isEqualTo("Olá, Aprender+!");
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
}
