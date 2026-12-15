package com.aprender.contentimporter.model;

import java.util.List;

public class ContentPack {

    private String discipline;
    private String subject;
    private String title;
    private String description;
    private int orderIndex;
    private List<ResourceDef> resources = List.of();
    private List<SkillDef> skills;

    public String getDiscipline() { return discipline; }
    public void setDiscipline(String discipline) { this.discipline = discipline; }

    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public int getOrderIndex() { return orderIndex; }
    public void setOrderIndex(int orderIndex) { this.orderIndex = orderIndex; }

    public List<ResourceDef> getResources() { return resources; }
    public void setResources(List<ResourceDef> resources) {
        this.resources = resources == null ? List.of() : resources;
    }

    public List<SkillDef> getSkills() { return skills; }
    public void setSkills(List<SkillDef> skills) { this.skills = skills; }
}