package com.aprender.backend.controller;

import com.aprender.backend.dto.QuestionAttemptRequest;
import com.aprender.backend.dto.QuestionAttemptResponse;
import com.aprender.backend.dto.QuestionDTO;
import com.aprender.backend.service.QuestionService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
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
    public List<QuestionDTO> listQuestions(
            @PathVariable UUID skillId,
            @RequestParam(required = false) String difficulty) {
        return questionService.listQuestionsBySkill(skillId, difficulty);
    }

    @PostMapping("/{questionId}/attempt")
    public QuestionAttemptResponse attempt(
            @PathVariable UUID skillId,
            @PathVariable UUID questionId,
            @RequestBody QuestionAttemptRequest request) {
        String answer = request.getAnswer();
        if (answer == null || answer.isBlank() || answer.length() > 200) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Resposta invalida");
        }
        return questionService.attempt(skillId, questionId, answer);
    }
}