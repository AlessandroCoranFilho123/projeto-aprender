package com.aprender.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;

import java.util.UUID;

@Schema(description = "Tentativa de resposta para a versão exibida")
public class QuestionAttemptRequest {

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED,
            description = "Resposta do estudante (texto, booleano ou número/fração)")
    private String answer;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED,
            description = "questionVersionId devolvido na sessão de prática")
    private UUID questionVersionId;

    public QuestionAttemptRequest() {}

    public QuestionAttemptRequest(String answer, UUID questionVersionId) {
        this.answer = answer;
        this.questionVersionId = questionVersionId;
    }

    public String getAnswer() { return answer; }
    public void setAnswer(String answer) { this.answer = answer; }

    public UUID getQuestionVersionId() { return questionVersionId; }
    public void setQuestionVersionId(UUID questionVersionId) { this.questionVersionId = questionVersionId; }
}
