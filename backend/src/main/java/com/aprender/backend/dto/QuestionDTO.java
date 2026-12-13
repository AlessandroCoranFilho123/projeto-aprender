package com.aprender.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;

import java.util.List;
import java.util.UUID;

@Schema(description = "Questão exibida na sessão de prática, sem gabarito")
public class QuestionDTO {

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private UUID id;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED,
            description = "Versão exibida; deve ser enviada na tentativa")
    private UUID questionVersionId;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private Integer versionNumber;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private QuestionType type;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private Difficulty difficulty;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private String slug;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private String statement;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED,
            description = "Vazio para questões que não são de múltipla escolha")
    private List<QuestionOptionDTO> options;

    // Sem answer/explanation: o gabarito nunca é enviado antes da tentativa

    public QuestionDTO() {}

    public QuestionDTO(UUID id, UUID questionVersionId, Integer versionNumber,
                       QuestionType type, Difficulty difficulty, String slug,
                       String statement, List<QuestionOptionDTO> options) {
        this.id = id;
        this.questionVersionId = questionVersionId;
        this.versionNumber = versionNumber;
        this.type = type;
        this.difficulty = difficulty;
        this.slug = slug;
        this.statement = statement;
        this.options = options;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public UUID getQuestionVersionId() { return questionVersionId; }
    public void setQuestionVersionId(UUID questionVersionId) { this.questionVersionId = questionVersionId; }

    public Integer getVersionNumber() { return versionNumber; }
    public void setVersionNumber(Integer versionNumber) { this.versionNumber = versionNumber; }

    public QuestionType getType() { return type; }
    public void setType(QuestionType type) { this.type = type; }

    public Difficulty getDifficulty() { return difficulty; }
    public void setDifficulty(Difficulty difficulty) { this.difficulty = difficulty; }

    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }

    public String getStatement() { return statement; }
    public void setStatement(String statement) { this.statement = statement; }

    public List<QuestionOptionDTO> getOptions() { return options; }
    public void setOptions(List<QuestionOptionDTO> options) { this.options = options; }
}
