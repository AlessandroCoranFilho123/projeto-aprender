package com.aprender.backend.web;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.HttpMediaTypeNotAcceptableException;
import org.springframework.web.HttpMediaTypeNotSupportedException;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.ServletWebRequest;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.net.URI;
import java.util.Map;
import java.util.UUID;

/**
 * Converte toda exceção da API em application/problem+json com `code` estável
 * (ADR-0018). Nenhuma mensagem de framework, SQL ou stack trace vaza na resposta.
 */
@RestControllerAdvice
public class ApiExceptionHandler {

    private static final Logger log = LoggerFactory.getLogger(ApiExceptionHandler.class);

    private static final Map<String, String> TITLES = Map.ofEntries(
            Map.entry("INVALID_REQUEST", "Requisição inválida"),
            Map.entry("INVALID_ANSWER", "Resposta inválida"),
            Map.entry("QUESTION_VERSION_REQUIRED", "Versão da questão obrigatória"),
            Map.entry("QUESTION_VERSION_MISMATCH", "Versão da questão inválida"),
            Map.entry("UNKNOWN_DIFFICULTY", "Dificuldade desconhecida"),
            Map.entry("INVALID_LIMIT", "Limite inválido"),
            Map.entry("SUBJECT_NOT_FOUND", "Tema não encontrado"),
            Map.entry("SKILL_NOT_FOUND", "Habilidade não encontrada"),
            Map.entry("QUESTION_NOT_FOUND", "Questão não encontrada"),
            Map.entry("LESSON_NOT_FOUND", "Lição não encontrada"),
            Map.entry("INTERNAL_ERROR", "Erro interno"),
            Map.entry("NOT_FOUND", "Recurso não encontrado"),
            Map.entry("METHOD_NOT_ALLOWED", "Método não permitido"),
            Map.entry("UNSUPPORTED_MEDIA_TYPE", "Tipo de conteúdo não suportado"),
            Map.entry("NOT_ACCEPTABLE", "Tipo de resposta não aceito")
    );

    @ExceptionHandler(ApiException.class)
    public ResponseEntity<ApiProblem> handleApi(ApiException ex, WebRequest request) {
        if (ex.getStatus().is5xxServerError()) {
            String traceId = newTraceId();
            log.error("api_error traceId={} code={} status={} detail={}",
                    traceId, ex.getCode(), ex.getStatus().value(), ex.getMessage());
            return problem(ex.getStatus(), ex.getCode(), ex.getMessage(), request, traceId);
        }
        return problem(ex.getStatus(), ex.getCode(), ex.getMessage(), request, null);
    }

    @ExceptionHandler({
            HttpMessageNotReadableException.class,
            MissingServletRequestParameterException.class,
            MethodArgumentTypeMismatchException.class
    })
    public ResponseEntity<ApiProblem> handleBadRequest(Exception ex, WebRequest request) {
        return problem(HttpStatus.BAD_REQUEST, "INVALID_REQUEST",
                "Corpo ou parâmetros da requisição são inválidos.", request, null);
    }

    @ExceptionHandler(NoResourceFoundException.class)
    public ResponseEntity<ApiProblem> handleNotFound(NoResourceFoundException ex, WebRequest request) {
        return problem(HttpStatus.NOT_FOUND, "NOT_FOUND",
                "Recurso não encontrado.", request, null);
    }

    @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
    public ResponseEntity<ApiProblem> handleMethodNotAllowed(
            HttpRequestMethodNotSupportedException ex, WebRequest request) {
        return problem(HttpStatus.METHOD_NOT_ALLOWED, "METHOD_NOT_ALLOWED",
                "Este endpoint não aceita o método " + ex.getMethod() + ".", request, null);
    }

    @ExceptionHandler(HttpMediaTypeNotSupportedException.class)
    public ResponseEntity<ApiProblem> handleUnsupportedMediaType(
            HttpMediaTypeNotSupportedException ex, WebRequest request) {
        return problem(HttpStatus.UNSUPPORTED_MEDIA_TYPE, "UNSUPPORTED_MEDIA_TYPE",
                "Tipo de conteúdo não suportado.", request, null);
    }

    @ExceptionHandler(HttpMediaTypeNotAcceptableException.class)
    public ResponseEntity<ApiProblem> handleNotAcceptable(
            HttpMediaTypeNotAcceptableException ex, WebRequest request) {
        return problem(HttpStatus.NOT_ACCEPTABLE, "NOT_ACCEPTABLE",
                "Este endpoint não produz o tipo pedido.", request, null);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiProblem> handleUnexpected(Exception ex, WebRequest request) {
        String traceId = newTraceId();
        log.error("api_unexpected_error traceId={} type={} message={}",
                traceId, ex.getClass().getSimpleName(), ex.getMessage(), ex);
        return problem(HttpStatus.INTERNAL_SERVER_ERROR, "INTERNAL_ERROR",
                "Erro interno. Tente novamente em instantes.", request, traceId);
    }

    private ResponseEntity<ApiProblem> problem(HttpStatus status, String code, String detail,
                                               WebRequest request, String traceId) {
        URI instance = null;
        if (request instanceof ServletWebRequest servlet) {
            instance = URI.create(servlet.getRequest().getRequestURI());
        }
        ApiProblem body = new ApiProblem(
                URI.create("urn:aprender:problem:" + code),
                TITLES.getOrDefault(code, "Erro"),
                status.value(),
                detail,
                instance,
                code,
                traceId);
        return ResponseEntity.status(status)
                .contentType(MediaType.APPLICATION_PROBLEM_JSON)
                .body(body);
    }

    private String newTraceId() {
        return UUID.randomUUID().toString().substring(0, 8);
    }
}
