package com.aprender.backend.controller;

import com.aprender.backend.domain.ContentNode;
import com.aprender.backend.repository.ContentNodeRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/subjects")
public class SubjectController {

    private final ContentNodeRepository contentNodeRepository;

    public SubjectController(ContentNodeRepository contentNodeRepository) {
        this.contentNodeRepository = contentNodeRepository;
    }

    @GetMapping
    public List<SubjectDTO> listSubjects() {
        return contentNodeRepository.findByType("subject").stream()
                .map(node -> new SubjectDTO(node.getId(), node.getTitle(), node.getSlug(),
                        node.getDiscipline(), node.getOrderIndex()))
                .collect(Collectors.toList());
    }

    public record SubjectDTO(UUID id, String title, String slug, String discipline, Integer orderIndex) {}
}