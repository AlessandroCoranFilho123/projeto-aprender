package com.aprender.backend.dto;

public class QuestionOptionDTO {

    private String optionId;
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