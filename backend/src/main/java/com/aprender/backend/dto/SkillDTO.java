package com.aprender.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@Schema(description = "Habilidade com contagens agregadas e contexto do tema")
public class SkillDTO {

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private UUID id;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private String code;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private String name;

    @Schema(nullable = true)
    private String description;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private Integer orderIndex;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private List<String> prerequisiteCodes;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private long questionCount;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED,
            description = "Contagem de questões por dificuldade (easy/medium/hard)")
    private Map<String, Long> difficultyCounts;

    // Contexto da skill (ADR-0019): evita varrer subjects no frontend.
    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private UUID subjectId;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private String subjectSlug;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private String subjectTitle;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private String discipline;

    @Schema(nullable = true,
            description = "Recursos externos de estudo desta habilidade (vídeo ou leitura)")
    private List<SubjectResourceDTO> resources;

    public SkillDTO() {}

    public SkillDTO(UUID id, String code, String name, String description,
                    Integer orderIndex, List<String> prerequisiteCodes,
                    long questionCount, Map<String, Long> difficultyCounts) {
        this(id, code, name, description, orderIndex, prerequisiteCodes,
                questionCount, difficultyCounts, null, null, null, null);
    }

    public SkillDTO(UUID id, String code, String name, String description,
                    Integer orderIndex, List<String> prerequisiteCodes,
                    long questionCount, Map<String, Long> difficultyCounts,
                    UUID subjectId, String subjectSlug, String subjectTitle,
                    String discipline) {
        this(id, code, name, description, orderIndex, prerequisiteCodes,
                questionCount, difficultyCounts, subjectId, subjectSlug,
                subjectTitle, discipline, List.of());
    }

    public SkillDTO(UUID id, String code, String name, String description,
                    Integer orderIndex, List<String> prerequisiteCodes,
                    long questionCount, Map<String, Long> difficultyCounts,
                    UUID subjectId, String subjectSlug, String subjectTitle,
                    String discipline, List<SubjectResourceDTO> resources) {
        this.id = id;
        this.code = code;
        this.name = name;
        this.description = description;
        this.orderIndex = orderIndex;
        this.prerequisiteCodes = prerequisiteCodes;
        this.questionCount = questionCount;
        this.difficultyCounts = difficultyCounts;
        this.subjectId = subjectId;
        this.subjectSlug = subjectSlug;
        this.subjectTitle = subjectTitle;
        this.discipline = discipline;
        this.resources = resources;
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

    public UUID getSubjectId() { return subjectId; }
    public void setSubjectId(UUID subjectId) { this.subjectId = subjectId; }

    public String getSubjectSlug() { return subjectSlug; }
    public void setSubjectSlug(String subjectSlug) { this.subjectSlug = subjectSlug; }

    public String getSubjectTitle() { return subjectTitle; }
    public void setSubjectTitle(String subjectTitle) { this.subjectTitle = subjectTitle; }

    public String getDiscipline() { return discipline; }
    public void setDiscipline(String discipline) { this.discipline = discipline; }

    public List<SubjectResourceDTO> getResources() { return resources; }
    public void setResources(List<SubjectResourceDTO> resources) { this.resources = resources; }
}
