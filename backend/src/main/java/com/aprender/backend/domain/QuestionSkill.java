package com.aprender.backend.domain;

import java.util.UUID;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Column;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.IdClass;
import jakarta.persistence.Table;

@Entity
@Table(name = "question_skill")
@IdClass(QuestionSkillId.class)
public class QuestionSkill {

    @Id
    @Column(name = "question_id", columnDefinition = "UUID")
    private UUID questionId;

    @Id
    @Column(name = "skill_id", columnDefinition = "UUID")
    private UUID skillId;

    @ManyToOne
    @JoinColumn(name = "question_id", insertable = false, updatable = false)
    private Question question;

    @ManyToOne
    @JoinColumn(name = "skill_id", insertable = false, updatable = false)
    private Skill skill;

    public QuestionSkill() {}

    public QuestionSkill(UUID questionId, UUID skillId) {
        this.questionId = questionId;
        this.skillId = skillId;
    }

    public UUID getQuestionId() { return questionId; }
    public void setQuestionId(UUID questionId) { this.questionId = questionId; }

    public UUID getSkillId() { return skillId; }
    public void setSkillId(UUID skillId) { this.skillId = skillId; }

    public Question getQuestion() { return question; }
    public void setQuestion(Question question) { this.question = question; }

    public Skill getSkill() { return skill; }
    public void setSkill(Skill skill) { this.skill = skill; }
}