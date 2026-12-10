package com.aprender.backend.domain;

import java.io.Serializable;
import java.util.UUID;
import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import java.util.Objects;

@Embeddable
public class QuestionSkillId implements Serializable {

    @Column(name = "question_id", columnDefinition = "UUID")
    private UUID questionId;

    @Column(name = "skill_id", columnDefinition = "UUID")
    private UUID skillId;

    public QuestionSkillId() {}

    public QuestionSkillId(UUID questionId, UUID skillId) {
        this.questionId = questionId;
        this.skillId = skillId;
    }

    public UUID getQuestionId() { return questionId; }
    public void setQuestionId(UUID questionId) { this.questionId = questionId; }

    public UUID getSkillId() { return skillId; }
    public void setSkillId(UUID skillId) { this.skillId = skillId; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof QuestionSkillId)) return false;
        QuestionSkillId that = (QuestionSkillId) o;
        return Objects.equals(questionId, that.questionId)
            && Objects.equals(skillId, that.skillId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(questionId, skillId);
    }
}