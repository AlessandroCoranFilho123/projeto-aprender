package com.aprender.backend.service;

import com.aprender.backend.domain.ContentNode;
import com.aprender.backend.dto.SubjectDTO;
import com.aprender.backend.repository.ContentNodeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class SubjectService {

    private final ContentNodeRepository contentNodeRepository;

    public SubjectService(ContentNodeRepository contentNodeRepository) {
        this.contentNodeRepository = contentNodeRepository;
    }

    /** Lista ordenada por disciplina e orderIndex (FUN-02, ADR-0019). */
    public List<SubjectDTO> listSubjects() {
        return contentNodeRepository.findByTypeOrderByDisciplineAscOrderIndexAsc("subject")
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    private SubjectDTO toDto(ContentNode node) {
        return new SubjectDTO(
                node.getId(),
                node.getTitle(),
                node.getSlug(),
                node.getDiscipline(),
                node.getOrderIndex());
    }
}
