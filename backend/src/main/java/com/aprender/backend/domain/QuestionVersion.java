package com.aprender.backend.domain;

import java.util.UUID;
import java.time.LocalDateTime;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Column;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Table;
import jakarta.persistence.OneToMany;
import java.util.List;

@Entity
@Table(name = "question_version")
public class QuestionVersion {

    @Id
    @Column(name = "id", columnDefinition = "UUID")
    private UUID id;

    @Column(name = "question_id", nullable = false, columnDefinition = "UUID")
    private UUID questionId;

    @Column(name = "version_number", nullable = false)
    private Integer versionNumber;

    @Column(name = "statement_md", nullable = false, columnDefinition = "TEXT")
    private String statementMd;

    @Column(name = "answer_json", nullable = false, columnDefinition = "JSONB")
    private String answerJson;

    @Column(name = "explanation_md", nullable = false, columnDefinition = "TEXT")
    private String explanationMd;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "is_current", nullable = false)
    private Boolean isCurrent;

    @ManyToOne
    @JoinColumn(name = "question_id", insertable = false, updatable = false)
    private Question question;

    @OneToMany(mappedBy = "questionVersion")
    private List<QuestionOption> options;

    public QuestionVersion() {}

    public QuestionVersion(UUID id, UUID questionId, Integer versionNumber,
                           String statementMd, String answerJson, String explanationMd,
                           LocalDateTime createdAt, Boolean isCurrent) {
        this.id = id;
        this.questionId = questionId;
        this.versionNumber = versionNumber;
        this.statementMd = statementMd;
        this.answerJson = answerJson;
        this.explanationMd = explanationMd;
        this.createdAt = createdAt;
        this.isCurrent = isCurrent;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public UUID getQuestionId() { return questionId; }
    public void setQuestionId(UUID questionId) { this.questionId = questionId; }

    public Integer getVersionNumber() { return versionNumber; }
    public void setVersionNumber(Integer versionNumber) { this.versionNumber = versionNumber; }

    public String getStatementMd() { return statementMd; }
    public void setStatementMd(String statementMd) { this.statementMd = statementMd; }

    public String getAnswerJson() { return answerJson; }
    public void setAnswerJson(String answerJson) { this.answerJson = answerJson; }

    public String getExplanationMd() { return explanationMd; }
    public void setExplanationMd(String explanationMd) { this.explanationMd = explanationMd; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public Boolean getIsCurrent() { return isCurrent; }
    public void setIsCurrent(Boolean isCurrent) { this.isCurrent = isCurrent; }

    public Question getQuestion() { return question; }
    public void setQuestion(Question question) { this.question = question; }

    public List<QuestionOption> getOptions() { return options; }
    public void setOptions(List<QuestionOption> options) { this.options = options; }
}