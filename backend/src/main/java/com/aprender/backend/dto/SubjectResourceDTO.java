package com.aprender.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Recurso externo de estudo do tema (vídeo ou leitura)")
public class SubjectResourceDTO {

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED)
    private String title;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED,
            description = "URL externa http(s); a interface abre em outra aba")
    private String url;

    @Schema(requiredMode = Schema.RequiredMode.REQUIRED,
            description = "Tipo do recurso: video ou article")
    private String kind;

    public SubjectResourceDTO() {}

    public SubjectResourceDTO(String title, String url, String kind) {
        this.title = title;
        this.url = url;
        this.kind = kind;
    }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }

    public String getKind() { return kind; }
    public void setKind(String kind) { this.kind = kind; }
}
