package com.aprender.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;

import java.util.UUID;

@Schema(description = "Tema do catálogo, ordenado por disciplina e orderIndex")
public class SubjectDTO {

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

    public SubjectDTO() {}

    public SubjectDTO(UUID id, String title, String slug, String discipline, Integer orderIndex) {
        this.id = id;
        this.title = title;
        this.slug = slug;
        this.discipline = discipline;
        this.orderIndex = orderIndex;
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
}
