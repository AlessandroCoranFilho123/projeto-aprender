package com.aprender.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;

import java.util.UUID;

@Schema(description = "Correção da tentativa na versão informada")
public class QuestionAttemptResponse {

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private boolean correct;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private String explanation;

    @Schema(nullable = true,
            description = "Gabarito correspondente à versão; nulo quando não representável")
    private String correctAnswer;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private UUID questionVersionId;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private Integer versionNumber;

    public QuestionAttemptResponse() {}

    public QuestionAttemptResponse(boolean correct, String explanation, String correctAnswer,
                                   UUID questionVersionId, Integer versionNumber) {
        this.correct = correct;
        this.explanation = explanation;
        this.correctAnswer = correctAnswer;
        this.questionVersionId = questionVersionId;
        this.versionNumber = versionNumber;
    }

    public boolean isCorrect() { return correct; }
    public void setCorrect(boolean correct) { this.correct = correct; }

    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }

    public String getCorrectAnswer() { return correctAnswer; }
    public void setCorrectAnswer(String correctAnswer) { this.correctAnswer = correctAnswer; }

    public UUID getQuestionVersionId() { return questionVersionId; }
    public void setQuestionVersionId(UUID questionVersionId) { this.questionVersionId = questionVersionId; }

    public Integer getVersionNumber() { return versionNumber; }
    public void setVersionNumber(Integer versionNumber) { this.versionNumber = versionNumber; }
}
