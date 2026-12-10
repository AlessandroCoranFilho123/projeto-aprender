package com.aprender.backend.domain;

import java.io.Serializable;
import java.util.UUID;
import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import java.util.Objects;

@Embeddable
public class SkillPrerequisiteId implements Serializable {

    @Column(name = "skill_id", columnDefinition = "UUID")
    private UUID skillId;

    @Column(name = "prerequisite_skill_id", columnDefinition = "UUID")
    private UUID prerequisiteSkillId;

    public SkillPrerequisiteId() {}

    public SkillPrerequisiteId(UUID skillId, UUID prerequisiteSkillId) {
        this.skillId = skillId;
        this.prerequisiteSkillId = prerequisiteSkillId;
    }

    public UUID getSkillId() { return skillId; }
    public void setSkillId(UUID skillId) { this.skillId = skillId; }

    public UUID getPrerequisiteSkillId() { return prerequisiteSkillId; }
    public void setPrerequisiteSkillId(UUID prerequisiteSkillId) { this.prerequisiteSkillId = prerequisiteSkillId; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof SkillPrerequisiteId)) return false;
        SkillPrerequisiteId that = (SkillPrerequisiteId) o;
        return Objects.equals(skillId, that.skillId)
            && Objects.equals(prerequisiteSkillId, that.prerequisiteSkillId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(skillId, prerequisiteSkillId);
    }
}