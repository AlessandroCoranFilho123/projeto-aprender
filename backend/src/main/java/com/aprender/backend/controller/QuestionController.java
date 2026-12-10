package com.aprender.backend.controller;

import com.aprender.backend.dto.QuestionAttemptRequest;
import com.aprender.backend.dto.QuestionAttemptResponse;
import com.aprender.backend.dto.QuestionDTO;
import com.aprender.backend.service.QuestionService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/skills/{skillId}/questions")
public class QuestionController {

    private final QuestionService questionService;

    public QuestionController(QuestionService questionService) {
        this.questionService = questionService;
    }

    @GetMapping
    public List<QuestionDTO> listQuestions(@PathVariable UUID skillId) {
        return questionService.listQuestionsBySkill(skillId);
    }

    @PostMapping("/{questionId}/attempt")
    public QuestionAttemptResponse attempt(
            @PathVariable UUID skillId,
            @PathVariable UUID questionId,
            @RequestBody QuestionAttemptRequest request) {
        return questionService.attempt(questionId, request.getAnswer());
    }
}