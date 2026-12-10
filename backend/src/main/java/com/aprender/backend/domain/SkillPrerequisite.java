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
@Table(name = "skill_prerequisite")
@IdClass(SkillPrerequisiteId.class)
public class SkillPrerequisite {

    @Id
    @Column(name = "skill_id", columnDefinition = "UUID")
    private UUID skillId;

    @Id
    @Column(name = "prerequisite_skill_id", columnDefinition = "UUID")
    private UUID prerequisiteSkillId;

    @ManyToOne
    @JoinColumn(name = "skill_id", insertable = false, updatable = false)
    private Skill skill;

    @ManyToOne
    @JoinColumn(name = "prerequisite_skill_id", insertable = false, updatable = false)
    private Skill prerequisiteSkill;

    public SkillPrerequisite() {}

    public SkillPrerequisite(UUID skillId, UUID prerequisiteSkillId) {
        this.skillId = skillId;
        this.prerequisiteSkillId = prerequisiteSkillId;
    }

    public UUID getSkillId() { return skillId; }
    public void setSkillId(UUID skillId) { this.skillId = skillId; }

    public UUID getPrerequisiteSkillId() { return prerequisiteSkillId; }
    public void setPrerequisiteSkillId(UUID prerequisiteSkillId) { this.prerequisiteSkillId = prerequisiteSkillId; }

    public Skill getSkill() { return skill; }
    public void setSkill(Skill skill) { this.skill = skill; }

    public Skill getPrerequisiteSkill() { return prerequisiteSkill; }
    public void setPrerequisiteSkill(Skill prerequisiteSkill) { this.prerequisiteSkill = prerequisiteSkill; }
}