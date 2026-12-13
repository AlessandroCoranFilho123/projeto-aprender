package com.aprender.backend.web;

import io.swagger.v3.oas.annotations.media.Schema;

import java.net.URI;

/**
 * Corpo de erro RFC 9457 publicado no contrato OpenAPI (ADR-0017/0018).
 * `code` é estável; `traceId` só aparece em erros 5xx.
 */
@Schema(name = "ApiProblem", description = "Erro da API no formato application/problem+json")
public class ApiProblem {

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED,
            example = "urn:aprender:problem:SKILL_NOT_FOUND")
    private URI type;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED, example = "Habilidade não encontrada")
    private String title;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED, example = "404")
    private int status;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private String detail;

    private URI instance;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED, example = "SKILL_NOT_FOUND")
    private String code;

    @Schema(nullable = true, description = "Identificador de correlação em erros 5xx")
    private String traceId;

    public ApiProblem() {}

    public ApiProblem(URI type, String title, int status, String detail, URI instance,
                      String code, String traceId) {
        this.type = type;
        this.title = title;
        this.status = status;
        this.detail = detail;
        this.instance = instance;
        this.code = code;
        this.traceId = traceId;
    }

    public URI getType() { return type; }
    public void setType(URI type) { this.type = type; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public int getStatus() { return status; }
    public void setStatus(int status) { this.status = status; }

    public String getDetail() { return detail; }
    public void setDetail(String detail) { this.detail = detail; }

    public URI getInstance() { return instance; }
    public void setInstance(URI instance) { this.instance = instance; }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }

    public String getTraceId() { return traceId; }
    public void setTraceId(String traceId) { this.traceId = traceId; }
}
