package com.aprender.backend.service;

import com.aprender.backend.domain.ContentNode;
import com.aprender.backend.domain.Skill;
import com.aprender.backend.domain.SubjectResource;
import com.aprender.backend.dto.RoadmapSubjectDTO;
import com.aprender.backend.dto.SkillDTO;
import com.aprender.backend.dto.SubjectResourceDTO;
import com.aprender.backend.repository.ContentNodeRepository;
import com.aprender.backend.repository.SkillRepository;
import com.aprender.backend.repository.SubjectResourceRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

/**
 * Catálogo completo em poucas consultas (PERF-01): substitui o fan-out de
 * HTTP no frontend (1 requisição por tema) por um único payload agregado.
 * Total de consultas: temas, skills, recursos externos, 2 contagens agregadas
 * e 2 de pré-requisitos — independente do tamanho do catálogo.
 */
@Service
@Transactional(readOnly = true)
public class RoadmapService {

    private final ContentNodeRepository contentNodeRepository;
    private final SkillRepository skillRepository;
    private final SubjectResourceRepository subjectResourceRepository;
    private final SkillDtoAssembler skillDtoAssembler;

    public RoadmapService(ContentNodeRepository contentNodeRepository,
                          SkillRepository skillRepository,
                          SubjectResourceRepository subjectResourceRepository,
                          SkillDtoAssembler skillDtoAssembler) {
        this.contentNodeRepository = contentNodeRepository;
        this.skillRepository = skillRepository;
        this.subjectResourceRepository = subjectResourceRepository;
        this.skillDtoAssembler = skillDtoAssembler;
    }

    public List<RoadmapSubjectDTO> roadmap() {
        List<ContentNode> subjects = contentNodeRepository
                .findByTypeOrderByDisciplineAscOrderIndexAsc("subject");
        if (subjects.isEmpty()) {
            return List.of();
        }

        List<UUID> subjectIds = subjects.stream()
                .map(ContentNode::getId)
                .collect(Collectors.toList());
        List<Skill> skills = skillRepository
                .findByContentNodeIdInOrderByContentNodeIdAscOrderIndexAsc(subjectIds);
        List<UUID> skillIds = skills.stream().map(Skill::getId).collect(Collectors.toList());

        Map<UUID, Long> questionCounts = skillDtoAssembler.loadQuestionCounts(skillIds);
        Map<UUID, Map<String, Long>> difficultyCounts = skillDtoAssembler.loadDifficultyCounts(skillIds);
        Map<UUID, List<String>> prerequisiteCodes = skillDtoAssembler.loadPrerequisiteCodes(skillIds);
        Map<UUID, List<SubjectResourceDTO>> skillResources = skillDtoAssembler.loadResources(skillIds);

        Map<UUID, List<Skill>> skillsBySubject = skills.stream()
                .collect(Collectors.groupingBy(
                        Skill::getContentNodeId,
                        LinkedHashMap::new,
                        Collectors.toList()));

        List<SubjectResource> resources = subjectResourceRepository
                .findByContentNodeIdInOrderByContentNodeIdAscOrderIndexAsc(subjectIds);
        Map<UUID, List<SubjectResourceDTO>> resourcesBySubject = resources.stream()
                .collect(Collectors.groupingBy(
                        SubjectResource::getContentNodeId,
                        LinkedHashMap::new,
                        Collectors.mapping(
                                resource -> new SubjectResourceDTO(
                                        resource.getTitle(), resource.getUrl(), resource.getKind()),
                                Collectors.toList())));

        List<RoadmapSubjectDTO> roadmap = new ArrayList<>(subjects.size());
        for (ContentNode subject : subjects) {
            ContentNode subjectContext = subject;
            List<Skill> subjectSkills = skillsBySubject.getOrDefault(subject.getId(), List.of());
            List<SkillDTO> skillDtos = subjectSkills.stream()
                    .map(skill -> skillDtoAssembler.toDto(
                            skill, subjectContext, questionCounts, difficultyCounts, prerequisiteCodes, skillResources))
                    .collect(Collectors.toList());
            long questionCount = subjectSkills.stream()
                    .mapToLong(skill -> questionCounts.getOrDefault(skill.getId(), 0L))
                    .sum();
            roadmap.add(new RoadmapSubjectDTO(
                    subject.getId(),
                    subject.getTitle(),
                    subject.getSlug(),
                    subject.getDiscipline(),
                    subject.getOrderIndex(),
                    questionCount,
                    skillDtos,
                    resourcesBySubject.getOrDefault(subject.getId(), List.of())));
        }
        return roadmap;
    }
}
