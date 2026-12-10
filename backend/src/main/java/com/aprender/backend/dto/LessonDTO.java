package com.aprender.backend.dto;

import java.util.UUID;

public class LessonDTO {

    private UUID id;
    private UUID skillId;
    private String title;
    private String contentMarkdown;
    private Integer orderIndex;

    public LessonDTO() {}

    public LessonDTO(UUID id, UUID skillId, String title, String contentMarkdown, Integer orderIndex) {
        this.id = id;
        this.skillId = skillId;
        this.title = title;
        this.contentMarkdown = contentMarkdown;
        this.orderIndex = orderIndex;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public UUID getSkillId() { return skillId; }
    public void setSkillId(UUID skillId) { this.skillId = skillId; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getContentMarkdown() { return contentMarkdown; }
    public void setContentMarkdown(String contentMarkdown) { this.contentMarkdown = contentMarkdown; }

    public Integer getOrderIndex() { return orderIndex; }
    public void setOrderIndex(Integer orderIndex) { this.orderIndex = orderIndex; }
}