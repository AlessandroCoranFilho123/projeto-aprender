package com.aprender.backend.dto;

import java.util.UUID;
import java.util.List;
import java.util.Map;

public class SkillDTO {

    private UUID id;
    private String code;
    private String name;
    private String description;
    private Integer orderIndex;
    private List<String> prerequisiteCodes;
    private long questionCount;
    private Map<String, Long> difficultyCounts;

    public SkillDTO() {}

    public SkillDTO(UUID id, String code, String name, String description,
                    Integer orderIndex, List<String> prerequisiteCodes) {
        this(id, code, name, description, orderIndex, prerequisiteCodes, 0);
    }

    public SkillDTO(UUID id, String code, String name, String description,
                    Integer orderIndex, List<String> prerequisiteCodes, long questionCount) {
        this(id, code, name, description, orderIndex, prerequisiteCodes, questionCount, Map.of());
    }

    public SkillDTO(UUID id, String code, String name, String description,
                    Integer orderIndex, List<String> prerequisiteCodes, long questionCount,
                    Map<String, Long> difficultyCounts) {
        this.id = id;
        this.code = code;
        this.name = name;
        this.description = description;
        this.orderIndex = orderIndex;
        this.prerequisiteCodes = prerequisiteCodes;
        this.questionCount = questionCount;
        this.difficultyCounts = difficultyCounts;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Integer getOrderIndex() { return orderIndex; }
    public void setOrderIndex(Integer orderIndex) { this.orderIndex = orderIndex; }

    public List<String> getPrerequisiteCodes() { return prerequisiteCodes; }
    public void setPrerequisiteCodes(List<String> prerequisiteCodes) { this.prerequisiteCodes = prerequisiteCodes; }

    public long getQuestionCount() { return questionCount; }
    public void setQuestionCount(long questionCount) { this.questionCount = questionCount; }

    public Map<String, Long> getDifficultyCounts() { return difficultyCounts; }
    public void setDifficultyCounts(Map<String, Long> difficultyCounts) {
        this.difficultyCounts = difficultyCounts;
    }
}