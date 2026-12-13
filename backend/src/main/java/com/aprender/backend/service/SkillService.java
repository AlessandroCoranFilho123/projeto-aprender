package com.aprender.backend.service;

import com.aprender.backend.domain.ContentNode;
import com.aprender.backend.domain.Skill;
import com.aprender.backend.dto.SkillDTO;
import com.aprender.backend.repository.ContentNodeRepository;
import com.aprender.backend.repository.QuestionRepository;
import com.aprender.backend.repository.SkillPrerequisiteRepository;
import com.aprender.backend.repository.SkillRepository;
import com.aprender.backend.web.ApiException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collection;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class SkillService {

    private final SkillRepository skillRepository;
    private final SkillPrerequisiteRepository skillPrerequisiteRepository;
    private final QuestionRepository questionRepository;
    private final ContentNodeRepository contentNodeRepository;

    public SkillService(SkillRepository skillRepository,
                        SkillPrerequisiteRepository skillPrerequisiteRepository,
                        QuestionRepository questionRepository,
                        ContentNodeRepository contentNodeRepository) {
        this.skillRepository = skillRepository;
        this.skillPrerequisiteRepository = skillPrerequisiteRepository;
        this.questionRepository = questionRepository;
        this.contentNodeRepository = contentNodeRepository;
    }

    /**
     * Skills do subject pelo slug (ADR-0019), com questionCount e
     * difficultyCounts agregados em consultas de lote (sem N+1).
     */
    public List<SkillDTO> listSkillsBySubjectSlug(String subjectSlug) {
        ContentNode subject = contentNodeRepository.findByTypeAndSlug("subject", subjectSlug)
                .orElseThrow(ApiException::subjectNotFound);
        List<Skill> skills = skillRepository
                .findByContentNodeIdOrderByOrderIndexAsc(subject.getId());
        if (skills.isEmpty()) {
            return List.of();
        }
        List<UUID> skillIds = skills.stream().map(Skill::getId).collect(Collectors.toList());
        Map<UUID, Long> questionCounts = loadQuestionCounts(skillIds);
        Map<UUID, Map<String, Long>> difficultyCounts = loadDifficultyCounts(skillIds);
        Map<UUID, List<String>> prerequisiteCodes = loadPrerequisiteCodes(skillIds);
        return skills.stream()
                .map(skill -> toDto(
                        skill,
                        subject,
                        questionCounts.getOrDefault(skill.getId(), 0L),
                        difficultyCounts.getOrDefault(skill.getId(), Map.of()),
                        prerequisiteCodes.getOrDefault(skill.getId(), List.of())))
                .collect(Collectors.toList());
    }

    /**
     * Contexto direto de uma skill (ADR-0019): o frontend não precisa varrer
     * subjects para saber a qual tema a skill pertence.
     */
    public SkillDTO getSkill(UUID skillId) {
        Skill skill = skillRepository.findById(skillId)
                .orElseThrow(ApiException::skillNotFound);
        ContentNode subject = contentNodeRepository.findById(skill.getContentNodeId())
                .orElseThrow(ApiException::skillNotFound);
        Map<String, Long> difficultyCounts = loadDifficultyCounts(List.of(skillId))
                .getOrDefault(skillId, Map.of());
        List<String> prerequisiteCodes = loadPrerequisiteCodes(List.of(skillId))
                .getOrDefault(skillId, List.of());
        return toDto(skill, subject, questionRepository.countBySkill(skillId),
                difficultyCounts, prerequisiteCodes);
    }

    private Map<UUID, Long> loadQuestionCounts(Collection<UUID> skillIds) {
        return questionRepository.countBySkillIds(List.copyOf(skillIds)).stream()
                .collect(Collectors.toMap(
                        QuestionRepository.SkillQuestionCount::getSkillId,
                        QuestionRepository.SkillQuestionCount::getTotal));
    }

    private Map<UUID, Map<String, Long>> loadDifficultyCounts(Collection<UUID> skillIds) {
        Map<UUID, Map<String, Long>> result = new HashMap<>();
        for (QuestionRepository.SkillDifficultyCount count :
                questionRepository.countBySkillIdsGroupByDifficulty(List.copyOf(skillIds))) {
            result.computeIfAbsent(count.getSkillId(), key -> new HashMap<>())
                    .put(count.getDifficulty(), count.getTotal());
        }
        return result;
    }

    /**
     * Códigos dos pré-requisitos em duas consultas (relações + skills), não
     * uma consulta por skill. A ordem de exibição segue a ordem das relações.
     */
    private Map<UUID, List<String>> loadPrerequisiteCodes(Collection<UUID> skillIds) {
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
        return result;
    }

    private SkillDTO toDto(Skill skill, ContentNode subject, long questionCount,
                           Map<String, Long> difficultyCounts,
                           List<String> prerequisiteCodes) {
        return new SkillDTO(
                skill.getId(),
                skill.getCode(),
                skill.getName(),
                skill.getDescription(),
                skill.getOrderIndex(),
                prerequisiteCodes,
                questionCount,
                difficultyCounts,
                subject.getId(),
                subject.getSlug(),
                subject.getTitle(),
                subject.getDiscipline());
    }
}
