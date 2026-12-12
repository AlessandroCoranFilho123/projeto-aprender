package com.aprender.backend.service;

import com.aprender.backend.domain.Skill;
import com.aprender.backend.domain.SkillPrerequisite;
import com.aprender.backend.dto.SkillDTO;
import com.aprender.backend.repository.QuestionRepository;
import com.aprender.backend.repository.SkillRepository;
import com.aprender.backend.repository.SkillPrerequisiteRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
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

    public SkillService(SkillRepository skillRepository,
                        SkillPrerequisiteRepository skillPrerequisiteRepository,
                        QuestionRepository questionRepository) {
        this.skillRepository = skillRepository;
        this.skillPrerequisiteRepository = skillPrerequisiteRepository;
        this.questionRepository = questionRepository;
    }

    public List<SkillDTO> listSkillsBySubject(UUID subjectNodeId) {
        List<Skill> skills = skillRepository.findByContentNodeIdOrderByOrderIndexAsc(subjectNodeId);
        if (skills.isEmpty()) {
            return List.of();
        }
        List<UUID> skillIds = skills.stream().map(Skill::getId).collect(Collectors.toList());
        Map<UUID, Long> questionCounts = questionRepository
                .countBySkillIds(skillIds)
                .stream()
                .collect(Collectors.toMap(
                        QuestionRepository.SkillQuestionCount::getSkillId,
                        QuestionRepository.SkillQuestionCount::getTotal));
        Map<UUID, Map<String, Long>> difficultyCounts = loadDifficultyCounts(skillIds);
        return skills.stream()
                .map(skill -> toDto(
                        skill,
                        questionCounts.getOrDefault(skill.getId(), 0L),
                        difficultyCounts.getOrDefault(skill.getId(), Map.of())))
                .collect(Collectors.toList());
    }

    public SkillDTO getSkill(UUID subjectId, UUID skillId) {
        Skill skill = skillRepository.findById(skillId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Skill não encontrada"));
        if (!subjectId.equals(skill.getContentNodeId())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Skill não pertence ao subject informado");
        }
        Map<String, Long> difficultyCounts = loadDifficultyCounts(List.of(skillId))
                .getOrDefault(skillId, Map.of());
        return toDto(skill, questionRepository.countByPrimarySkillId(skillId), difficultyCounts);
    }

    private Map<UUID, Map<String, Long>> loadDifficultyCounts(List<UUID> skillIds) {
        Map<UUID, Map<String, Long>> result = new HashMap<>();
        for (QuestionRepository.SkillDifficultyCount count :
                questionRepository.countBySkillIdsGroupByDifficulty(skillIds)) {
            result.computeIfAbsent(count.getSkillId(), key -> new HashMap<>())
                    .put(count.getDifficulty(), count.getTotal());
        }
        return result;
    }

    private SkillDTO toDto(Skill skill, long questionCount,
                           Map<String, Long> difficultyCounts) {
        List<String> prereqCodes = skillPrerequisiteRepository.findBySkillId(skill.getId()).stream()
                .map(SkillPrerequisite::getPrerequisiteSkillId)
                .map(skillRepository::findById)
                .filter(java.util.Optional::isPresent)
                .map(java.util.Optional::get)
                .map(Skill::getCode)
                .collect(Collectors.toList());

        return new SkillDTO(
                skill.getId(),
                skill.getCode(),
                skill.getName(),
                skill.getDescription(),
                skill.getOrderIndex(),
                prereqCodes,
                questionCount,
                difficultyCounts
        );
    }
}