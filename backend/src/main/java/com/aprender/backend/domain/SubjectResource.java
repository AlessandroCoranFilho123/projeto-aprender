package com.aprender.backend.domain;

import java.util.UUID;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 * Recurso externo de estudo de um tema. Somente leitura na API: o importador de
 * conteúdo é a única fonte de escrita.
 */
@Entity
@Table(name = "subject_resource")
public class SubjectResource {

    @Id
    @Column(name = "id", columnDefinition = "UUID")
    private UUID id;

    @Column(name = "content_node_id", nullable = false, columnDefinition = "UUID")
    private UUID contentNodeId;

    @Column(name = "title", nullable = false, length = 200)
    private String title;

    @Column(name = "url", nullable = false, length = 500)
    private String url;

    @Column(name = "kind", nullable = false, length = 20)
    private String kind;

    @Column(name = "order_index", nullable = false)
    private Integer orderIndex;

    public SubjectResource() {}

    public SubjectResource(UUID id, UUID contentNodeId, String title, String url,
                           String kind, Integer orderIndex) {
        this.id = id;
        this.contentNodeId = contentNodeId;
        this.title = title;
        this.url = url;
        this.kind = kind;
        this.orderIndex = orderIndex;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public UUID getContentNodeId() { return contentNodeId; }
    public void setContentNodeId(UUID contentNodeId) { this.contentNodeId = contentNodeId; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }

    public String getKind() { return kind; }
    public void setKind(String kind) { this.kind = kind; }

    public Integer getOrderIndex() { return orderIndex; }
    public void setOrderIndex(Integer orderIndex) { this.orderIndex = orderIndex; }
}
