package com.aprender.backend.domain;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Column;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Table;
import java.util.UUID;

@Entity
@Table(name = "skill_resource")
public class SkillResource {

    @Id
    @Column(name = "id", columnDefinition = "UUID")
    private UUID id;

    @Column(name = "skill_id", nullable = false, columnDefinition = "UUID")
    private UUID skillId;

    @Column(name = "title", nullable = false, length = 200)
    private String title;

    @Column(name = "url", nullable = false, length = 500)
    private String url;

    @Column(name = "kind", nullable = false, length = 20)
    private String kind; // video, article

    @Column(name = "order_index", nullable = false)
    private Integer orderIndex;

    public SkillResource() {}

    public SkillResource(UUID id, UUID skillId, String title, String url,
                         String kind, Integer orderIndex) {
        this.id = id;
        this.skillId = skillId;
        this.title = title;
        this.url = url;
        this.kind = kind;
        this.orderIndex = orderIndex;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public UUID getSkillId() { return skillId; }
    public void setSkillId(UUID skillId) { this.skillId = skillId; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }

    public String getKind() { return kind; }
    public void setKind(String kind) { this.kind = kind; }

    public Integer getOrderIndex() { return orderIndex; }
    public void setOrderIndex(Integer orderIndex) { this.orderIndex = orderIndex; }
}
