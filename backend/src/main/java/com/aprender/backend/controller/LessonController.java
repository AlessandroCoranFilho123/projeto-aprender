package com.aprender.backend.controller;

import com.aprender.backend.dto.LessonDTO;
import com.aprender.backend.service.LessonService;
import com.aprender.backend.web.ApiProblem;
import com.aprender.backend.web.ContentCache;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/skills/{skillId}/lesson")
@Tag(name = "Lessons", description = "Lição de uma habilidade")
public class LessonController {

    private final LessonService lessonService;
    private final ContentCache contentCache;

    public LessonController(LessonService lessonService, ContentCache contentCache) {
        this.lessonService = lessonService;
        this.contentCache = contentCache;
    }

    @GetMapping
    @Operation(summary = "Obtém a lição da habilidade (uma por skill)")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Lição encontrada"),
            @ApiResponse(responseCode = "304", description = "Conteúdo não modificado"),
            @ApiResponse(responseCode = "404", description = "Habilidade ou lição não encontrada",
                    content = @Content(mediaType = "application/problem+json",
                            schema = @Schema(implementation = ApiProblem.class))),
            @ApiResponse(responseCode = "500", description = "Erro interno",
                    content = @Content(mediaType = "application/problem+json",
                            schema = @Schema(implementation = ApiProblem.class)))
    })
    public ResponseEntity<LessonDTO> getLesson(
            @PathVariable UUID skillId,
            @RequestHeader(value = HttpHeaders.IF_NONE_MATCH, required = false)
            String ifNoneMatch) {
        return contentCache.cached("/api/v1/skills/" + skillId + "/lesson", ifNoneMatch,
                () -> lessonService.getLessonBySkill(skillId));
    }
}
