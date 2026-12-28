package com.aprender.backend.service;

import com.aprender.backend.domain.ContentNode;
import com.aprender.backend.domain.Skill;
import com.aprender.backend.domain.SkillResource;
import com.aprender.backend.dto.SkillDTO;
import com.aprender.backend.dto.SubjectResourceDTO;
import com.aprender.backend.repository.QuestionRepository;
import com.aprender.backend.repository.SkillPrerequisiteRepository;
import com.aprender.backend.repository.SkillResourceRepository;
import com.aprender.backend.repository.SkillRepository;
import org.springframework.stereotype.Component;

import java.util.Collection;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

/**
 * Monta {@link SkillDTO} com contagens agregadas em lote (sem N+1).
 * Compartilhado por {@link SkillService} e {@link RoadmapService} para que
 * listagem por tema e roadmap agregado usem exatamente as mesmas consultas.
 */
@Component
public class SkillDtoAssembler {

    private final SkillRepository skillRepository;
    private final SkillPrerequisiteRepository skillPrerequisiteRepository;
    private final SkillResourceRepository skillResourceRepository;
    private final QuestionRepository questionRepository;

    public SkillDtoAssembler(SkillRepository skillRepository,
                             SkillPrerequisiteRepository skillPrerequisiteRepository,
                             SkillResourceRepository skillResourceRepository,
                             QuestionRepository questionRepository) {
        this.skillRepository = skillRepository;
        this.skillPrerequisiteRepository = skillPrerequisiteRepository;
        this.skillResourceRepository = skillResourceRepository;
        this.questionRepository = questionRepository;
    }

    public Map<UUID, Long> loadQuestionCounts(Collection<UUID> skillIds) {
        if (skillIds.isEmpty()) {
            return Map.of();
        }
        return questionRepository.countBySkillIds(List.copyOf(skillIds)).stream()
                .collect(Collectors.toMap(
                        QuestionRepository.SkillQuestionCount::getSkillId,
                        QuestionRepository.SkillQuestionCount::getTotal));
    }

    public Map<UUID, Map<String, Long>> loadDifficultyCounts(Collection<UUID> skillIds) {
        Map<UUID, Map<String, Long>> result = new HashMap<>();
        if (skillIds.isEmpty()) {
            return result;
        }
        for (QuestionRepository.SkillDifficultyCount count :
                questionRepository.countBySkillIdsGroupByDifficulty(List.copyOf(skillIds))) {
            result.computeIfAbsent(count.getSkillId(), key -> new HashMap<>())
                    .put(count.getDifficulty(), count.getTotal());
        }
        return result;
    }

    /**
     * Códigos dos pré-requisitos em duas consultas (relações + skills), não
     * uma consulta por skill. A ordem de exibição é estável (alfabética em pt-BR)
     * para que o payload não dependa da ordem física das linhas do banco.
     */
    public Map<UUID, List<String>> loadPrerequisiteCodes(Collection<UUID> skillIds) {
        if (skillIds.isEmpty()) {
            return Map.of();
        }
        List<com.aprender.backend.domain.SkillPrerequisite> prerequisites =
                skillPrerequisiteRepository.findBySkillIdIn(List.copyOf(skillIds));
        if (prerequisites.isEmpty()) {
            return Map.of();
        }
        List<UUID> prerequisiteSkillIds = prerequisites.stream()
                .map(com.aprender.backend.domain.SkillPrerequisite::getPrerequisiteSkillId)
                .distinct()
                .collect(Collectors.toList());
        Map<UUID, String> codesById = skillRepository.findAllById(prerequisiteSkillIds)
                .stream()
                .collect(Collectors.toMap(Skill::getId, Skill::getCode));

        Map<UUID, List<String>> result = new HashMap<>();
        for (com.aprender.backend.domain.SkillPrerequisite prerequisite : prerequisites) {
            String code = codesById.get(prerequisite.getPrerequisiteSkillId());
            if (code != null) {
                result.computeIfAbsent(prerequisite.getSkillId(), key -> new java.util.ArrayList<>())
                        .add(code);
            }
        }
        result.values().forEach(codes ->
                codes.sort(String::compareToIgnoreCase));
        return result;
    }

    public Map<UUID, List<SubjectResourceDTO>> loadResources(Collection<UUID> skillIds) {
        if (skillIds.isEmpty()) {
            return Map.of();
        }
        Map<UUID, List<SubjectResourceDTO>> result = new HashMap<>();
        for (UUID skillId : skillIds) {
            List<SkillResource> resources = skillResourceRepository
                    .findBySkillIdOrderByOrderIndexAsc(skillId);
            result.put(skillId, resources.stream()
                    .map(r -> new SubjectResourceDTO(r.getTitle(), r.getUrl(), r.getKind()))
                    .toList());
        }
        return result;
    }

    public SkillDTO toDto(Skill skill, ContentNode subject,
                          Map<UUID, Long> questionCounts,
                          Map<UUID, Map<String, Long>> difficultyCounts,
                          Map<UUID, List<String>> prerequisiteCodes,
                          Map<UUID, List<SubjectResourceDTO>> resources) {
        return new SkillDTO(
                skill.getId(),
                skill.getCode(),
                skill.getName(),
                skill.getDescription(),
                skill.getOrderIndex(),
                prerequisiteCodes.getOrDefault(skill.getId(), List.of()),
                questionCounts.getOrDefault(skill.getId(), 0L),
                difficultyCounts.getOrDefault(skill.getId(), Map.of()),
                subject.getId(),
                subject.getSlug(),
                subject.getTitle(),
                subject.getDiscipline(),
                resources.getOrDefault(skill.getId(), List.of()));
    }
}
