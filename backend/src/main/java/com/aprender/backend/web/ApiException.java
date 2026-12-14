package com.aprender.backend.web;

import org.springframework.http.HttpStatus;

/**
 * Exceção de domínio da API. Carrega o status HTTP e o código estável
 * (ADR-0018); a mensagem é segura para exibir ao usuário.
 */
public class ApiException extends RuntimeException {

    private final HttpStatus status;
    private final String code;

    public ApiException(HttpStatus status, String code, String detail) {
        super(detail);
        this.status = status;
        this.code = code;
    }

    public HttpStatus getStatus() {
        return status;
    }

    public String getCode() {
        return code;
    }

    public static ApiException invalidRequest(String detail) {
        return new ApiException(HttpStatus.BAD_REQUEST, "INVALID_REQUEST", detail);
    }

    public static ApiException invalidAnswer(String detail) {
        return new ApiException(HttpStatus.BAD_REQUEST, "INVALID_ANSWER", detail);
    }

    public static ApiException questionVersionRequired() {
        return new ApiException(HttpStatus.BAD_REQUEST, "QUESTION_VERSION_REQUIRED",
                "Informe a versão da questão exibida (questionVersionId).");
    }

    public static ApiException questionVersionMismatch() {
        return new ApiException(HttpStatus.BAD_REQUEST, "QUESTION_VERSION_MISMATCH",
                "A versão informada não existe ou não pertence a esta questão.");
    }

    private static final int MAX_ECHOED_LENGTH = 40;

    /** Ecoa o valor enviado pelo cliente sem virar vetor de payload gigante. */
    private static String echo(String value) {
        if (value == null) {
            return "nulo";
        }
        String cleaned = value.strip().replaceAll("[\\p{Cntrl}]", " ");
        return cleaned.length() <= MAX_ECHOED_LENGTH
                ? cleaned
                : cleaned.substring(0, MAX_ECHOED_LENGTH) + "…";
    }

    public static ApiException unknownDifficulty(String value) {
        return new ApiException(HttpStatus.BAD_REQUEST, "UNKNOWN_DIFFICULTY",
                "Dificuldade desconhecida: " + echo(value) + ". Use easy, medium ou hard.");
    }

    public static ApiException invalidLimit(String value) {
        return new ApiException(HttpStatus.BAD_REQUEST, "INVALID_LIMIT",
                "Limite inválido: " + echo(value) + ". Use um inteiro entre 1 e 50.");
    }

    public static ApiException subjectNotFound() {
        return new ApiException(HttpStatus.NOT_FOUND, "SUBJECT_NOT_FOUND",
                "Tema não encontrado.");
    }

    public static ApiException skillNotFound() {
        return new ApiException(HttpStatus.NOT_FOUND, "SKILL_NOT_FOUND",
                "Habilidade não encontrada.");
    }

    public static ApiException questionNotFound() {
        return new ApiException(HttpStatus.NOT_FOUND, "QUESTION_NOT_FOUND",
                "Questão não encontrada para a habilidade informada.");
    }

    public static ApiException lessonNotFound() {
        return new ApiException(HttpStatus.NOT_FOUND, "LESSON_NOT_FOUND",
                "Nenhuma lição cadastrada para esta habilidade.");
    }

    public static ApiException internalError() {
        return new ApiException(HttpStatus.INTERNAL_SERVER_ERROR, "INTERNAL_ERROR",
                "Erro interno. Tente novamente em instantes.");
    }
}
