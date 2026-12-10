package com.aprender.backend.controller;

import com.aprender.backend.dto.LessonDTO;
import com.aprender.backend.service.LessonService;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/skills/{skillId}/lesson")
public class LessonController {

    private final LessonService lessonService;

    public LessonController(LessonService lessonService) {
        this.lessonService = lessonService;
    }

    @GetMapping
    public LessonDTO getLesson(@PathVariable UUID skillId) {
        return lessonService.getLessonBySkill(skillId);
    }
}