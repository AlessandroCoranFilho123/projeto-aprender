package com.aprender.contentimporter.model;

import java.util.List;

public class SkillDef {

    private String id;
    private String name;
    private String description;
    private int orderIndex;
    private List<String> prerequisites;
    private List<ResourceDef> resources;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public int getOrderIndex() { return orderIndex; }
    public void setOrderIndex(int orderIndex) { this.orderIndex = orderIndex; }

    public List<String> getPrerequisites() { return prerequisites; }
    public void setPrerequisites(List<String> prerequisites) { this.prerequisites = prerequisites; }

    public List<ResourceDef> getResources() { return resources; }
    public void setResources(List<ResourceDef> resources) { this.resources = resources; }
}