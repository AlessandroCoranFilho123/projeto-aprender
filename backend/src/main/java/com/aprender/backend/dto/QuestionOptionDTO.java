package com.aprender.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Alternativa exibida antes da tentativa (sem indicar a correta)")
public class QuestionOptionDTO {

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private String optionId;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private String text;

    // is_correct e common_error NÃO são enviados ao frontend antes da tentativa

    public QuestionOptionDTO() {}

    public QuestionOptionDTO(String optionId, String text) {
        this.optionId = optionId;
        this.text = text;
    }

    public String getOptionId() { return optionId; }
    public void setOptionId(String optionId) { this.optionId = optionId; }

    public String getText() { return text; }
    public void setText(String text) { this.text = text; }
}
