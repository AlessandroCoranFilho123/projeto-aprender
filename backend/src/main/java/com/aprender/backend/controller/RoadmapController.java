package com.aprender.backend.controller;

import com.aprender.backend.dto.RoadmapSubjectDTO;
import com.aprender.backend.service.RoadmapService;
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
@RequestMapping("/api/v1/roadmap")
@Tag(name = "Roadmap", description = "Catálogo agregado para páginas de conteúdo")
public class RoadmapController {

    private final RoadmapService roadmapService;
    private final ContentCache contentCache;

    public RoadmapController(RoadmapService roadmapService, ContentCache contentCache) {
        this.roadmapService = roadmapService;
        this.contentCache = contentCache;
    }

    @GetMapping
    @Operation(summary = "Catálogo completo em uma resposta (temas, habilidades e contagens)")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Catálogo completo"),
            @ApiResponse(responseCode = "304", description = "Conteúdo não modificado"),
            @ApiResponse(responseCode = "500", description = "Erro interno",
                    content = @Content(mediaType = "application/problem+json",
                            schema = @Schema(implementation = ApiProblem.class)))
    })
    public ResponseEntity<List<RoadmapSubjectDTO>> roadmap(
            @RequestHeader(value = HttpHeaders.IF_NONE_MATCH, required = false)
            String ifNoneMatch) {
        return contentCache.cached("/api/v1/roadmap", ifNoneMatch, () -> roadmapService.roadmap());
    }
}
