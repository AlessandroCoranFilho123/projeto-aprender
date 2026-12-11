package com.aprender.backend.controller;

import com.aprender.backend.dto.SkillDTO;
import com.aprender.backend.service.SkillService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/subjects/{subjectId}/skills")
public class SkillController {

    private final SkillService skillService;

    public SkillController(SkillService skillService) {
        this.skillService = skillService;
    }

    @GetMapping
    public List<SkillDTO> listSkills(@PathVariable UUID subjectId) {
        return skillService.listSkillsBySubject(subjectId);
    }

    @GetMapping("/{skillId}")
    public SkillDTO getSkill(@PathVariable UUID subjectId, @PathVariable UUID skillId) {
        return skillService.getSkill(subjectId, skillId);
    }
}