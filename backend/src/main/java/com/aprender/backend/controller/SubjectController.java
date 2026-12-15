package com.aprender.backend.controller;

import com.aprender.backend.dto.SubjectDTO;
import com.aprender.backend.service.SubjectService;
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
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/subjects")
@Tag(name = "Subjects", description = "Temas do catálogo")
public class SubjectController {

    private final SubjectService subjectService;
    private final ContentCache contentCache;

    public SubjectController(SubjectService subjectService, ContentCache contentCache) {
        this.subjectService = subjectService;
        this.contentCache = contentCache;
    }

    @GetMapping
    @Operation(summary = "Lista os temas ordenados por disciplina e orderIndex")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Temas do catálogo"),
            @ApiResponse(responseCode = "304", description = "Conteúdo não modificado"),
            @ApiResponse(responseCode = "500", description = "Erro interno",
                    content = @Content(mediaType = "application/problem+json",
                            schema = @Schema(implementation = ApiProblem.class)))
    })
    public ResponseEntity<List<SubjectDTO>> listSubjects(
            @RequestHeader(value = HttpHeaders.IF_NONE_MATCH, required = false)
            String ifNoneMatch) {
        return contentCache.cached("/api/v1/subjects", ifNoneMatch,
                () -> subjectService.listSubjects());
    }
}
