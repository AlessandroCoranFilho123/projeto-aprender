package com.aprender.backend.service;

import com.aprender.backend.domain.ContentNode;
import com.aprender.backend.domain.Skill;
import com.aprender.backend.dto.SkillDTO;
import com.aprender.backend.dto.SubjectResourceDTO;
import com.aprender.backend.repository.ContentNodeRepository;
import com.aprender.backend.repository.SkillRepository;
import com.aprender.backend.web.ApiException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class SkillService {

    private final SkillRepository skillRepository;
    private final ContentNodeRepository contentNodeRepository;
    private final SkillDtoAssembler skillDtoAssembler;

    public SkillService(SkillRepository skillRepository,
                        ContentNodeRepository contentNodeRepository,
                        SkillDtoAssembler skillDtoAssembler) {
        this.skillRepository = skillRepository;
        this.contentNodeRepository = contentNodeRepository;
        this.skillDtoAssembler = skillDtoAssembler;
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
        return toDtos(skills, subject, skillIds);
    }

    private List<SkillDTO> toDtos(List<Skill> skills, ContentNode subject, List<UUID> skillIds) {
        Map<UUID, Long> questionCounts = skillDtoAssembler.loadQuestionCounts(skillIds);
        Map<UUID, Map<String, Long>> difficultyCounts = skillDtoAssembler.loadDifficultyCounts(skillIds);
        Map<UUID, List<String>> prerequisiteCodes = skillDtoAssembler.loadPrerequisiteCodes(skillIds);
        Map<UUID, List<SubjectResourceDTO>> resources = skillDtoAssembler.loadResources(skillIds);
        return skills.stream()
                .map(skill -> skillDtoAssembler.toDto(
                        skill, subject, questionCounts, difficultyCounts, prerequisiteCodes, resources))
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
        List<UUID> skillIds = List.of(skillId);
        Map<UUID, List<SubjectResourceDTO>> resources = skillDtoAssembler.loadResources(skillIds);
        return skillDtoAssembler.toDto(
                skill, subject,
                skillDtoAssembler.loadQuestionCounts(skillIds),
                skillDtoAssembler.loadDifficultyCounts(skillIds),
                skillDtoAssembler.loadPrerequisiteCodes(skillIds),
                resources);
    }
}
