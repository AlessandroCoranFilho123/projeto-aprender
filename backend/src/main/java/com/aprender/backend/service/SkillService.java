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
        Map<UUID, Long> questionCounts = questionRepository
                .countBySkillIds(skills.stream().map(Skill::getId).collect(Collectors.toList()))
                .stream()
                .collect(Collectors.toMap(
                        QuestionRepository.SkillQuestionCount::getSkillId,
                        QuestionRepository.SkillQuestionCount::getTotal));
        return skills.stream()
                .map(skill -> toDto(skill, questionCounts.getOrDefault(skill.getId(), 0L)))
                .collect(Collectors.toList());
    }

    public SkillDTO getSkill(UUID subjectId, UUID skillId) {
        Skill skill = skillRepository.findById(skillId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Skill não encontrada"));
        if (!subjectId.equals(skill.getContentNodeId())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Skill não pertence ao subject informado");
        }
        return toDto(skill, questionRepository.countBySkillId(skillId));
    }

    private SkillDTO toDto(Skill skill, long questionCount) {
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
                questionCount
        );
    }
}