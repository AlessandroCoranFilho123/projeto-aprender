package com.aprender.backend.service;

import com.aprender.backend.domain.Lesson;
import com.aprender.backend.dto.LessonDTO;
import com.aprender.backend.repository.LessonRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class LessonService {

    private final LessonRepository lessonRepository;

    public LessonService(LessonRepository lessonRepository) {
        this.lessonRepository = lessonRepository;
    }

    public LessonDTO getLessonBySkill(UUID skillId) {
        List<Lesson> lessons = lessonRepository.findBySkillIdOrderByOrderIndexAsc(skillId);
        if (lessons.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Nenhuma lição encontrada para a skill");
        }
        Lesson lesson = lessons.get(0);
        return new LessonDTO(
                lesson.getId(),
                lesson.getSkillId(),
                lesson.getTitle(),
                lesson.getContentMarkdown(),
                lesson.getOrderIndex()
        );
    }
}