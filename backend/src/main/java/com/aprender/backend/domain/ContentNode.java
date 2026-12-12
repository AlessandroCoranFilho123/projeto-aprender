package com.aprender.backend.domain;

import java.util.UUID;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Column;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Table;
import jakarta.persistence.OneToMany;
import java.util.List;

@Entity
@Table(name = "content_node")
public class ContentNode {

    @Id
    @Column(name = "id", columnDefinition = "UUID")
    private UUID id;

    /**
     * Escrita usa a FK escalar; a relação {@link #parent} é somente leitura.
     * Não altere as duas representações ao mesmo tempo (DB-10).
     */
    @Column(name = "parent_id", columnDefinition = "UUID")
    private UUID parentId;

    @Column(name = "type", nullable = false, length = 50)
    private String type;

    @Column(name = "title", nullable = false, length = 200)
    private String title;

    @Column(name = "slug", nullable = false, length = 200)
    private String slug;

    @Column(name = "discipline", nullable = false, length = 50)
    private String discipline;

    @Column(name = "order_index", nullable = false)
    private Integer orderIndex;

    @ManyToOne
    @JoinColumn(name = "parent_id", insertable = false, updatable = false)
    private ContentNode parent;

    @OneToMany(mappedBy = "parent")
    private List<ContentNode> children;

    public ContentNode() {}

    public ContentNode(UUID id, UUID parentId, String type, String title,
                       String slug, String discipline, Integer orderIndex) {
        this.id = id;
        this.parentId = parentId;
        this.type = type;
        this.title = title;
        this.slug = slug;
        this.discipline = discipline;
        this.orderIndex = orderIndex;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public UUID getParentId() { return parentId; }
    public void setParentId(UUID parentId) { this.parentId = parentId; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }

    public String getDiscipline() { return discipline; }
    public void setDiscipline(String discipline) { this.discipline = discipline; }

    public Integer getOrderIndex() { return orderIndex; }
    public void setOrderIndex(Integer orderIndex) { this.orderIndex = orderIndex; }

    public ContentNode getParent() { return parent; }
    public void setParent(ContentNode parent) { this.parent = parent; }

    public List<ContentNode> getChildren() { return children; }
    public void setChildren(List<ContentNode> children) { this.children = children; }
}