package com.aprender.backend.controller;

import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.web.client.RestClient;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class HelloControllerTest {

    @LocalServerPort
    private int port;

    private RestClient client() {
        return RestClient.create("http://localhost:" + port);
    }

    @Test
    void helloReturnsMessage() {
        Map<?, ?> body = client().get().uri("/api/hello").retrieve().body(Map.class);
        assertThat(body).isNotNull();
        assertThat(body.get("message")).isEqualTo("Olá, Aprender+!");
    }

    @Test
    void healthReturnsUp() {
        Map<?, ?> body = client().get().uri("/api/health").retrieve().body(Map.class);
        assertThat(body).isNotNull();
        assertThat(body.get("status")).isEqualTo("UP");
    }

}
