package com.aprender.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;

import java.util.List;
import java.util.UUID;

@Schema(description = "Sessão de prática amostrada no servidor")
public class PracticeSessionDTO {

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private UUID skillId;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private int limit;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED,
            description = "Total de questões disponíveis para a skill e filtro")
    private long availableCount;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private List<QuestionDTO> items;

    public PracticeSessionDTO() {}

    public PracticeSessionDTO(UUID skillId, int limit, long availableCount, List<QuestionDTO> items) {
        this.skillId = skillId;
        this.limit = limit;
        this.availableCount = availableCount;
        this.items = items;
    }

    public UUID getSkillId() { return skillId; }
    public void setSkillId(UUID skillId) { this.skillId = skillId; }

    public int getLimit() { return limit; }
    public void setLimit(int limit) { this.limit = limit; }

    public long getAvailableCount() { return availableCount; }
    public void setAvailableCount(long availableCount) { this.availableCount = availableCount; }

    public List<QuestionDTO> getItems() { return items; }
    public void setItems(List<QuestionDTO> items) { this.items = items; }
}
