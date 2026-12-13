package com.aprender.backend.domain;

import java.time.OffsetDateTime;
import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

/**
 * Registro de uma publicação do catálogo (ADR-0015/0016). O backend só lê a
 * última publicação com sucesso, para derivar o ETag de conteúdo (ADR-0019);
 * a escrita é responsabilidade exclusiva do importador.
 */
@Entity
@Table(name = "catalog_publication")
public class CatalogPublication {

    @Id
    @Column(name = "id", columnDefinition = "UUID")
    private UUID id;

    @Column(name = "status", nullable = false, length = 20)
    private String status;

    @Column(name = "git_commit", length = 64)
    private String gitCommit;

    @JdbcTypeCode(SqlTypes.CHAR)
    @Column(name = "content_checksum", nullable = false, length = 64,
            columnDefinition = "char(64)")
    private String contentChecksum;

    @Column(name = "started_at", nullable = false)
    private OffsetDateTime startedAt;

    @Column(name = "finished_at", nullable = false)
    private OffsetDateTime finishedAt;

    public CatalogPublication() {}

    public UUID getId() { return id; }
    public String getStatus() { return status; }
    public String getGitCommit() { return gitCommit; }
    public String getContentChecksum() { return contentChecksum; }
    public OffsetDateTime getStartedAt() { return startedAt; }
    public OffsetDateTime getFinishedAt() { return finishedAt; }
}
