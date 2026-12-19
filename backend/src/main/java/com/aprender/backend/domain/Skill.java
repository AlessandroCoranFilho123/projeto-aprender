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
@Table(name = "skill")
public class Skill {

    @Id
    @Column(name = "id", columnDefinition = "UUID")
    private UUID id;

    @Column(name = "content_node_id", nullable = false, columnDefinition = "UUID")
    private UUID contentNodeId;

    @Column(name = "code", nullable = false, length = 200, unique = true)
    private String code;

    @Column(name = "name", nullable = false, length = 200)
    private String name;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "order_index", nullable = false)
    private Integer orderIndex;

    @ManyToOne
    @JoinColumn(name = "content_node_id", insertable = false, updatable = false)
    private ContentNode contentNode;

    @OneToMany(mappedBy = "skill")
    private List<SkillPrerequisite> prerequisites;

    @OneToMany(mappedBy = "prerequisiteSkill")
    private List<SkillPrerequisite> requiredBy;

    @OneToMany(mappedBy = "skill")
    private List<Lesson> lessons;

    @OneToMany(mappedBy = "skill")
    private List<QuestionSkill> questionSkills;

    public Skill() {}

    public Skill(UUID id, UUID contentNodeId, String code, String name,
                 String description, Integer orderIndex) {
        this.id = id;
        this.contentNodeId = contentNodeId;
        this.code = code;
        this.name = name;
        this.description = description;
        this.orderIndex = orderIndex;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public UUID getContentNodeId() { return contentNodeId; }
    public void setContentNodeId(UUID contentNodeId) { this.contentNodeId = contentNodeId; }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Integer getOrderIndex() { return orderIndex; }
    public void setOrderIndex(Integer orderIndex) { this.orderIndex = orderIndex; }

    public ContentNode getContentNode() { return contentNode; }
    public void setContentNode(ContentNode contentNode) { this.contentNode = contentNode; }

    public List<SkillPrerequisite> getPrerequisites() { return prerequisites; }
    public void setPrerequisites(List<SkillPrerequisite> prerequisites) { this.prerequisites = prerequisites; }

    public List<SkillPrerequisite> getRequiredBy() { return requiredBy; }
    public void setRequiredBy(List<SkillPrerequisite> requiredBy) { this.requiredBy = requiredBy; }

    public List<Lesson> getLessons() { return lessons; }
    public void setLessons(List<Lesson> lessons) { this.lessons = lessons; }

    public List<QuestionSkill> getQuestionSkills() { return questionSkills; }
    public void setQuestionSkills(List<QuestionSkill> questionSkills) { this.questionSkills = questionSkills; }
}