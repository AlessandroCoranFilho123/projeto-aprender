package com.aprender.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class HelloController {

    @GetMapping("/hello")
    public Map<String, String> hello() {
        return Map.of("message", "Olá, Aprender+!");
    }

    // /api/v1/health e o caminho configurado no healthcheck do Render e ja
    // antecipa a versao /api/v1 da ADR-0017. /api/health segue por compatibilidade.
    @GetMapping({"/health", "/v1/health"})
    public Map<String, String> health() {
        return Map.of("status", "UP");
    }

}
