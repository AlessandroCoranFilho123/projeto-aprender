package com.aprender.backend.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

/**
 * Metadados do contrato OpenAPI versionado em docs/api/openapi.yaml (ADR-0017).
 */
@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI aprenderOpenApi() {
        return new OpenAPI().info(new Info()
                        .title("Projeto Aprender API")
                        .version("1.0.0")
                        .description("API pública v1 do Projeto Aprender. Erros usam application/problem+json."))
                // URL relativa evita gravar localhost/porta aleatória no artefato.
                .servers(List.of(new Server().url("/").description("mesma origem")));
    }
}
