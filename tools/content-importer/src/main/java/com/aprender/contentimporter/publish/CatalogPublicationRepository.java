package com.aprender.contentimporter.publish;

import tools.jackson.databind.ObjectMapper;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.UUID;

/**
 * Registro de execuções em catalog_publication (ADR-0015/0016). O sucesso é
 * gravado na mesma transação do conteúdo; a falha em transação separada.
 */
public class CatalogPublicationRepository {

    private final Connection conn;
    private final ObjectMapper mapper;

    public CatalogPublicationRepository(Connection conn, ObjectMapper mapper) {
        this.conn = conn;
        this.mapper = mapper;
    }

    public UUID succeeded(String gitCommit, String checksum, Map<String, Long> counts,
                          Instant startedAt, Instant finishedAt) throws SQLException {
        return insert("succeeded", gitCommit, checksum, counts, startedAt, finishedAt, null);
    }

    public UUID failed(String checksum, Map<String, Long> counts, Instant startedAt,
                       Instant finishedAt, String errorMessage) throws SQLException {
        return insert("failed", null, checksum, counts, startedAt, finishedAt,
                sanitize(errorMessage));
    }

    private UUID insert(String status, String gitCommit, String checksum,
                        Map<String, Long> counts, Instant startedAt, Instant finishedAt,
                        String errorMessage) throws SQLException {
        UUID id = UUID.randomUUID();
        String countsJson = CanonicalJson.of(mapper, counts == null ? Map.of() : counts);
        try (PreparedStatement ps = conn.prepareStatement(
                "INSERT INTO catalog_publication (id, status, git_commit, content_checksum, "
                        + "counts, started_at, finished_at, error_message) "
                        + "VALUES (?, ?, ?, ?, ?::jsonb, ?, ?, ?)")) {
            ps.setObject(1, id);
            ps.setString(2, status);
            ps.setString(3, gitCommit);
            ps.setString(4, checksum);
            ps.setString(5, countsJson);
            ps.setTimestamp(6, Timestamp.from(startedAt));
            ps.setTimestamp(7, Timestamp.from(finishedAt));
            ps.setString(8, errorMessage);
            ps.executeUpdate();
        }
        return id;
    }

    private String sanitize(String message) {
        if (message == null || message.isBlank()) {
            return "Falha sem detalhe disponivel.";
        }
        String sanitized = message
                .replaceAll("(?i)password=\\S+", "password=***")
                .replaceAll("(?i)jdbc:[^\\s]+", "jdbc:***")
                .replaceAll("\\s+", " ")
                .trim();
        return sanitized.length() <= 2000 ? sanitized : sanitized.substring(0, 2000);
    }

    public static Map<String, Long> emptyCounts() {
        Map<String, Long> counts = new LinkedHashMap<>();
        counts.put("subjects", 0L);
        counts.put("skills", 0L);
        counts.put("prerequisites", 0L);
        counts.put("lessons", 0L);
        counts.put("questions", 0L);
        counts.put("questionSkills", 0L);
        counts.put("questionVersions", 0L);
        counts.put("questionOptions", 0L);
        return counts;
    }
}
