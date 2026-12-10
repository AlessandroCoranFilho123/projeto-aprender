package com.aprender.backend.domain;

import java.util.UUID;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Column;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Table;
import jakarta.persistence.OneToMany;
import java.util.List;

@Entity
@Table(name = "question")
public class Question {

    @Id
    @Column(name = "id", columnDefinition = "UUID")
    private UUID id;

    @Column(name = "skill_id", nullable = false, columnDefinition = "UUID")
    private UUID skillId;

    @Column(name = "type", nullable = false, length = 30)
    private String type;

    @Column(name = "difficulty", nullable = false, length = 20)
    private String difficulty;

    @Column(name = "slug", nullable = false, length = 200)
    private String slug;

    @ManyToOne
    @JoinColumn(name = "skill_id", insertable = false, updatable = false)
    private Skill skill;

    @OneToMany(mappedBy = "question")
    private List<QuestionVersion> versions;

    @OneToMany(mappedBy = "question")
    private List<QuestionSkill> questionSkills;

    public Question() {}

    public Question(UUID id, UUID skillId, String type, String difficulty, String slug) {
        this.id = id;
        this.skillId = skillId;
        this.type = type;
        this.difficulty = difficulty;
        this.slug = slug;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public UUID getSkillId() { return skillId; }
    public void setSkillId(UUID skillId) { this.skillId = skillId; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }

    public Skill getSkill() { return skill; }
    public void setSkill(Skill skill) { this.skill = skill; }

    public List<QuestionVersion> getVersions() { return versions; }
    public void setVersions(List<QuestionVersion> versions) { this.versions = versions; }

    public List<QuestionSkill> getQuestionSkills() { return questionSkills; }
    public void setQuestionSkills(List<QuestionSkill> questionSkills) { this.questionSkills = questionSkills; }
}