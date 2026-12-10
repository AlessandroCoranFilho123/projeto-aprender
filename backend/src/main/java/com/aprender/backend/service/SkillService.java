package com.aprender.backend.service;

import com.aprender.backend.domain.Skill;
import com.aprender.backend.domain.SkillPrerequisite;
import com.aprender.backend.dto.SkillDTO;
import com.aprender.backend.repository.SkillRepository;
import com.aprender.backend.repository.SkillPrerequisiteRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class SkillService {

    private final SkillRepository skillRepository;
    private final SkillPrerequisiteRepository skillPrerequisiteRepository;

    public SkillService(SkillRepository skillRepository,
                        SkillPrerequisiteRepository skillPrerequisiteRepository) {
        this.skillRepository = skillRepository;
        this.skillPrerequisiteRepository = skillPrerequisiteRepository;
    }

    public List<SkillDTO> listSkillsBySubject(UUID subjectNodeId) {
        List<Skill> skills = skillRepository.findByContentNodeIdOrderByOrderIndexAsc(subjectNodeId);
        return skills.stream().map(this::toDto).collect(Collectors.toList());
    }

    public SkillDTO getSkill(UUID skillId) {
        Skill skill = skillRepository.findById(skillId)
                .orElseThrow(() -> new IllegalArgumentException("Skill não encontrada: " + skillId));
        return toDto(skill);
    }

    private SkillDTO toDto(Skill skill) {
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
                prereqCodes
        );
    }
}