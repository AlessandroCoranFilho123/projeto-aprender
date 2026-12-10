package com.aprender.backend.dto;

import java.util.UUID;
import java.util.List;

public class QuestionDTO {

    private UUID id;
    private String type;
    private String difficulty;
    private String slug;
    private String statement;
    private List<QuestionOptionDTO> options;

    // Sem answer/explanation: o gabarito nunca é enviado antes da tentativa

    public QuestionDTO() {}

    public QuestionDTO(UUID id, String type, String difficulty, String slug,
                       String statement, List<QuestionOptionDTO> options) {
        this.id = id;
        this.type = type;
        this.difficulty = difficulty;
        this.slug = slug;
        this.statement = statement;
        this.options = options;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }

    public String getStatement() { return statement; }
    public void setStatement(String statement) { this.statement = statement; }

    public List<QuestionOptionDTO> getOptions() { return options; }
    public void setOptions(List<QuestionOptionDTO> options) { this.options = options; }
}