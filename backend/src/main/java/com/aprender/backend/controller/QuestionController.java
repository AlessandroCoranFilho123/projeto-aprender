package com.aprender.backend.controller;

import com.aprender.backend.dto.PracticeSessionDTO;
import com.aprender.backend.dto.QuestionAttemptRequest;
import com.aprender.backend.dto.QuestionAttemptResponse;
import com.aprender.backend.service.QuestionService;
import com.aprender.backend.web.ApiProblem;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/skills/{skillId}")
@Tag(name = "Practice", description = "Sessão amostrada e tentativa de resposta")
public class QuestionController {

    private final QuestionService questionService;

    public QuestionController(QuestionService questionService) {
        this.questionService = questionService;
    }

    @GetMapping("/practice-session")
    @Operation(summary = "Cria uma sessão de prática amostrada sem expor o gabarito")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Sessão criada"),
            @ApiResponse(responseCode = "400", description = "Limite ou dificuldade inválidos",
                    content = @Content(mediaType = "application/problem+json",
                            schema = @Schema(implementation = ApiProblem.class))),
            @ApiResponse(responseCode = "404", description = "Habilidade não encontrada",
                    content = @Content(mediaType = "application/problem+json",
                            schema = @Schema(implementation = ApiProblem.class))),
            @ApiResponse(responseCode = "500", description = "Erro interno",
                    content = @Content(mediaType = "application/problem+json",
                            schema = @Schema(implementation = ApiProblem.class)))
    })
    public ResponseEntity<PracticeSessionDTO> practiceSession(
            @PathVariable UUID skillId,
            @Parameter(description = "easy, medium ou hard; ausente = todas")
            @RequestParam(required = false) String difficulty,
            @Parameter(description = "Quantidade entre 1 e 50; padrão 10")
            @RequestParam(required = false) String limit) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(questionService.practiceSession(skillId, difficulty, limit));
    }

    @PostMapping("/questions/{questionId}/attempt")
    @Operation(summary = "Corrige a resposta exatamente na versão exibida")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Tentativa corrigida"),
            @ApiResponse(responseCode = "400", description = "Resposta ou versão inválida",
                    content = @Content(mediaType = "application/problem+json",
                            schema = @Schema(implementation = ApiProblem.class))),
            @ApiResponse(responseCode = "404", description = "Questão não vinculada à habilidade",
                    content = @Content(mediaType = "application/problem+json",
                            schema = @Schema(implementation = ApiProblem.class))),
            @ApiResponse(responseCode = "500", description = "Erro interno",
                    content = @Content(mediaType = "application/problem+json",
                            schema = @Schema(implementation = ApiProblem.class)))
    })
    public ResponseEntity<QuestionAttemptResponse> attempt(
            @PathVariable UUID skillId,
            @PathVariable UUID questionId,
            @RequestBody QuestionAttemptRequest request) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(questionService.attempt(
                        skillId, questionId, request.getAnswer(), request.getQuestionVersionId()));
    }
}
