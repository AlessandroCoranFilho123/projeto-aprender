package com.aprender.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;

import java.util.List;
import java.util.UUID;

@Schema(description = "Tema do catálogo com habilidades, pré-requisitos e contagens agregadas")
public class RoadmapSubjectDTO {

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private UUID id;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private String title;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private String slug;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private String discipline;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private Integer orderIndex;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED,
            description = "Total de questões do tema, somado das habilidades")
    private long questionCount;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private List<SkillDTO> skills;

    public RoadmapSubjectDTO() {}

    public RoadmapSubjectDTO(UUID id, String title, String slug, String discipline,
                             Integer orderIndex, long questionCount, List<SkillDTO> skills) {
        this.id = id;
        this.title = title;
        this.slug = slug;
        this.discipline = discipline;
        this.orderIndex = orderIndex;
        this.questionCount = questionCount;
        this.skills = skills;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }

    public String getDiscipline() { return discipline; }
    public void setDiscipline(String discipline) { this.discipline = discipline; }

    public Integer getOrderIndex() { return orderIndex; }
    public void setOrderIndex(Integer orderIndex) { this.orderIndex = orderIndex; }

    public long getQuestionCount() { return questionCount; }
    public void setQuestionCount(long questionCount) { this.questionCount = questionCount; }

    public List<SkillDTO> getSkills() { return skills; }
    public void setSkills(List<SkillDTO> skills) { this.skills = skills; }
}
