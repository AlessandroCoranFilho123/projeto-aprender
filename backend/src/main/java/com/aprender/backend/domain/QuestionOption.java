package com.aprender.backend.domain;

import java.util.UUID;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Column;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Table;

@Entity
@Table(name = "question_option")
public class QuestionOption {

    @Id
    @Column(name = "id", columnDefinition = "UUID")
    private UUID id;

    @Column(name = "question_version_id", nullable = false, columnDefinition = "UUID")
    private UUID questionVersionId;

    @Column(name = "option_id", nullable = false, length = 10)
    private String optionId;

    @Column(name = "text_md", nullable = false, columnDefinition = "TEXT")
    private String textMd;

    @Column(name = "is_correct", nullable = false)
    private Boolean isCorrect;

    @Column(name = "common_error", columnDefinition = "TEXT")
    private String commonError;

    @ManyToOne
    @JoinColumn(name = "question_version_id", insertable = false, updatable = false)
    private QuestionVersion questionVersion;

    public QuestionOption() {}

    public QuestionOption(UUID id, UUID questionVersionId, String optionId,
                          String textMd, Boolean isCorrect, String commonError) {
        this.id = id;
        this.questionVersionId = questionVersionId;
        this.optionId = optionId;
        this.textMd = textMd;
        this.isCorrect = isCorrect;
        this.commonError = commonError;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public UUID getQuestionVersionId() { return questionVersionId; }
    public void setQuestionVersionId(UUID questionVersionId) { this.questionVersionId = questionVersionId; }

    public String getOptionId() { return optionId; }
    public void setOptionId(String optionId) { this.optionId = optionId; }

    public String getTextMd() { return textMd; }
    public void setTextMd(String textMd) { this.textMd = textMd; }

    public Boolean getIsCorrect() { return isCorrect; }
    public void setIsCorrect(Boolean isCorrect) { this.isCorrect = isCorrect; }

    public String getCommonError() { return commonError; }
    public void setCommonError(String commonError) { this.commonError = commonError; }

    public QuestionVersion getQuestionVersion() { return questionVersion; }
    public void setQuestionVersion(QuestionVersion questionVersion) { this.questionVersion = questionVersion; }
}