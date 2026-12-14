package com.aprender.backend.controller;

import com.aprender.backend.dto.SkillDTO;
import com.aprender.backend.service.SkillService;
import com.aprender.backend.web.ApiProblem;
import com.aprender.backend.web.ContentCache;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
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

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1")
@Tag(name = "Skills", description = "Habilidades por tema ou por id")
public class SkillController {

    private final SkillService skillService;
    private final ContentCache contentCache;

    public SkillController(SkillService skillService, ContentCache contentCache) {
        this.skillService = skillService;
        this.contentCache = contentCache;
    }

    @GetMapping("/subjects/{slug}/skills")
    @Operation(summary = "Lista as habilidades de um tema pelo slug")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Habilidades do tema"),
            @ApiResponse(responseCode = "304", description = "Conteúdo não modificado"),
            @ApiResponse(responseCode = "404", description = "Tema não encontrado",
                    content = @Content(mediaType = "application/problem+json",
                            schema = @Schema(implementation = ApiProblem.class))),
            @ApiResponse(responseCode = "500", description = "Erro interno",
                    content = @Content(mediaType = "application/problem+json",
                            schema = @Schema(implementation = ApiProblem.class)))
    })
    public ResponseEntity<List<SkillDTO>> listSkills(
            @Parameter(description = "Slug do tema") @PathVariable String slug,
            @RequestHeader(value = HttpHeaders.IF_NONE_MATCH, required = false)
            String ifNoneMatch) {
        return contentCache.cached("/api/v1/subjects/" + slug + "/skills", ifNoneMatch,
                () -> skillService.listSkillsBySubjectSlug(slug));
    }

    @GetMapping("/skills/{skillId}")
    @Operation(summary = "Obtém uma habilidade com contexto, contagens e pré-requisitos")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Habilidade encontrada"),
            @ApiResponse(responseCode = "304", description = "Conteúdo não modificado"),
            @ApiResponse(responseCode = "404", description = "Habilidade não encontrada",
                    content = @Content(mediaType = "application/problem+json",
                            schema = @Schema(implementation = ApiProblem.class))),
            @ApiResponse(responseCode = "500", description = "Erro interno",
                    content = @Content(mediaType = "application/problem+json",
                            schema = @Schema(implementation = ApiProblem.class)))
    })
    public ResponseEntity<SkillDTO> getSkill(
            @PathVariable UUID skillId,
            @RequestHeader(value = HttpHeaders.IF_NONE_MATCH, required = false)
            String ifNoneMatch) {
        return contentCache.cached("/api/v1/skills/" + skillId, ifNoneMatch,
                () -> skillService.getSkill(skillId));
    }
}
