package com.aprender.backend.controller;

import io.swagger.v3.oas.annotations.Hidden;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class HelloController {

    @Hidden
    @GetMapping("/api/v1/hello")
    public Map<String, String> hello() {
        return Map.of("message", "Olá, Aprender+!");
    }

    // Health operacional (Render/Docker) fora do contrato público documentado.
    // /api/health segue por compatibilidade com healthchecks antigos.
    @Hidden
    @GetMapping({"/api/health", "/api/v1/health"})
    public Map<String, String> health() {
        return Map.of("status", "UP");
    }
}
