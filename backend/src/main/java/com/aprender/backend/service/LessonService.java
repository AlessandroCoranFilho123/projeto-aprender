package com.aprender.backend.service;

import com.aprender.backend.domain.Lesson;
import com.aprender.backend.dto.LessonDTO;
import com.aprender.backend.repository.LessonRepository;
import com.aprender.backend.repository.SkillRepository;
import com.aprender.backend.web.ApiException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class LessonService {

    private final LessonRepository lessonRepository;
    private final SkillRepository skillRepository;

    public LessonService(LessonRepository lessonRepository,
                         SkillRepository skillRepository) {
        this.lessonRepository = lessonRepository;
        this.skillRepository = skillRepository;
    }

    /**
     * Uma lição por skill (ADR-0014). Skill inexistente e skill sem lição
     * têm códigos distintos (FUN-03, ADR-0018).
     */
    public LessonDTO getLessonBySkill(UUID skillId) {
        if (!skillRepository.existsById(skillId)) {
            throw ApiException.skillNotFound();
        }
        Lesson lesson = lessonRepository.findBySkillId(skillId)
                .orElseThrow(ApiException::lessonNotFound);
        return new LessonDTO(
                lesson.getId(),
                lesson.getSkillId(),
                lesson.getTitle(),
                lesson.getContentMarkdown(),
                lesson.getOrderIndex()
        );
    }
}
