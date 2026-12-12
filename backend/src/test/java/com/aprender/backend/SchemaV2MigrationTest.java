package com.aprender.backend;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import com.aprender.backend.support.EmbeddedPostgresSupport;
import java.io.IOException;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.UUID;
import org.flywaydb.core.Flyway;
import org.flywaydb.core.api.FlywayException;
import org.junit.jupiter.api.Test;

/**
 * Valida a migração V1 → V2 sobre dados existentes (DB-01, DB-05, DB-07, DB-08).
 *
 * <p>Os cenários usam bancos efêmeros separados para provar que os reparos são
 * determinísticos e que dados impossíveis de reparar abortam a migração com
 * relatório, sem apagar conteúdo.</p>
 */
class SchemaV2MigrationTest {

    @Test
    void repairsDuplicateCurrentVersionsAndMissingCurrentOnUpgrade() throws Exception {
        String url = freshDatabase();
        migrate(url, "1");

        UUID subjectId = UUID.randomUUID();
        UUID skillId = UUID.randomUUID();
        UUID questionWithDuplicates = UUID.randomUUID();
        UUID questionWithoutCurrent = UUID.randomUUID();

        try (Connection connection = DriverManager.getConnection(url, "postgres", "");
             Statement statement = connection.createStatement()) {
            statement.executeUpdate("""
                    insert into content_node
                        (id, parent_id, type, title, slug, discipline, order_index)
                    values ('%s', null, 'subject', 'Fundamentos', 'fundamentos', 'mathematics', 1)
                    """.formatted(subjectId));
            statement.executeUpdate("""
                    insert into skill
                        (id, content_node_id, code, name, description, order_index)
                    values ('%s', '%s', 'nat-v2', 'Adição', 'Somar', 101)
                    """.formatted(skillId, subjectId));
            statement.executeUpdate("""
                    insert into question (id, skill_id, type, difficulty, slug)
                    values
                        ('%s', '%s', 'numeric', 'easy', 'q-duplicates'),
                        ('%s', '%s', 'numeric', 'easy', 'q-without-current')
                    """.formatted(
                    questionWithDuplicates, skillId,
                    questionWithoutCurrent, skillId));
            statement.executeUpdate("""
                    insert into question_skill (question_id, skill_id)
                    values ('%s', '%s'), ('%s', '%s')
                    """.formatted(
                    questionWithDuplicates, skillId,
                    questionWithoutCurrent, skillId));
            statement.executeUpdate("""
                    insert into question_version
                        (id, question_id, version_number, statement_md, answer_json,
                         explanation_md, created_at, is_current)
                    values
                        ('%s', '%s', 1, 'V1', '{"type":"exact_integer","value":1}'::jsonb,
                         'E1', current_timestamp, true),
                        ('%s', '%s', 2, 'V2', '{"type":"exact_integer","value":2}'::jsonb,
                         'E2', current_timestamp, true),
                        ('%s', '%s', 1, 'V1', '{"type":"exact_integer","value":1}'::jsonb,
                         'E1', current_timestamp, false),
                        ('%s', '%s', 2, 'V2', '{"type":"exact_integer","value":2}'::jsonb,
                         'E2', current_timestamp, false)
                    """.formatted(
                    UUID.randomUUID(), questionWithDuplicates,
                    UUID.randomUUID(), questionWithDuplicates,
                    UUID.randomUUID(), questionWithoutCurrent,
                    UUID.randomUUID(), questionWithoutCurrent));
        }

        migrate(url, null);

        try (Connection connection = DriverManager.getConnection(url, "postgres", "");
             PreparedStatement statement = connection.prepareStatement("""
                     select version_number, is_current
                     from question_version
                     where question_id = ?
                     order by version_number
                     """)) {
            statement.setObject(1, questionWithDuplicates);
            try (ResultSet rs = statement.executeQuery()) {
                assertThat(rs.next()).isTrue();
                assertThat(rs.getInt("version_number")).isEqualTo(1);
                assertThat(rs.getBoolean("is_current")).isFalse();
                assertThat(rs.next()).isTrue();
                assertThat(rs.getInt("version_number")).isEqualTo(2);
                assertThat(rs.getBoolean("is_current")).isTrue();
            }

            statement.setObject(1, questionWithoutCurrent);
            try (ResultSet rs = statement.executeQuery()) {
                assertThat(rs.next()).isTrue();
                assertThat(rs.getInt("version_number")).isEqualTo(1);
                assertThat(rs.getBoolean("is_current")).isFalse();
                assertThat(rs.next()).isTrue();
                assertThat(rs.getInt("version_number")).isEqualTo(2);
                assertThat(rs.getBoolean("is_current")).isTrue();
            }
        }

        try (Connection connection = DriverManager.getConnection(url, "postgres", "");
             Statement statement = connection.createStatement();
             ResultSet rs = statement.executeQuery("""
                     select count(*) from flyway_schema_history
                     where version = '2' and success = true
                     """)) {
            assertThat(rs.next()).isTrue();
            assertThat(rs.getInt(1)).isEqualTo(1);
        }
    }

    @Test
    void abortsWhenSkillHasMoreThanOneLesson() throws Exception {
        String url = freshDatabase();
        migrate(url, "1");
        insertSubjectAndSkill(url);

        try (Connection connection = DriverManager.getConnection(url, "postgres", "");
             PreparedStatement statement = connection.prepareStatement("""
                     insert into lesson (id, skill_id, title, content_markdown, order_index)
                     values (?, ?, ?, ?, ?)
                     """)) {
            UUID skillId = firstSkillId(connection);
            for (int i = 1; i <= 2; i++) {
                statement.setObject(1, UUID.randomUUID());
                statement.setObject(2, skillId);
                statement.setString(3, "Lição " + i);
                statement.setString(4, "Conteúdo");
                statement.setInt(5, i);
                statement.executeUpdate();
            }
        }

        assertThatThrownBy(() -> migrate(url, null))
                .isInstanceOf(FlywayException.class)
                .hasStackTraceContaining("mais de uma lição");
    }

    @Test
    void abortsWhenQuestionDomainIsInvalid() throws Exception {
        String url = freshDatabase();
        migrate(url, "1");
        insertSubjectAndSkill(url);

        try (Connection connection = DriverManager.getConnection(url, "postgres", "");
             Statement statement = connection.createStatement()) {
            UUID skillId = firstSkillId(connection);
            UUID questionId = UUID.randomUUID();
            statement.executeUpdate("""
                    insert into question (id, skill_id, type, difficulty, slug)
                    values ('%s', '%s', 'essay', 'easy', 'q-invalid')
                    """.formatted(questionId, skillId));
            statement.executeUpdate("""
                    insert into question_skill (question_id, skill_id)
                    values ('%s', '%s')
                    """.formatted(questionId, skillId));
        }

        assertThatThrownBy(() -> migrate(url, null))
                .isInstanceOf(FlywayException.class)
                .hasStackTraceContaining("fora do domínio");
    }

    @Test
    void abortsWhenPrimarySkillIsNotInQuestionSkill() throws Exception {
        String url = freshDatabase();
        migrate(url, "1");
        insertSubjectAndSkill(url);

        try (Connection connection = DriverManager.getConnection(url, "postgres", "");
             Statement statement = connection.createStatement()) {
            UUID skillId = firstSkillId(connection);
            statement.executeUpdate("""
                    insert into question (id, skill_id, type, difficulty, slug)
                    values ('%s', '%s', 'numeric', 'easy', 'q-orphan')
                    """.formatted(UUID.randomUUID(), skillId));
        }

        assertThatThrownBy(() -> migrate(url, null))
                .isInstanceOf(FlywayException.class)
                .hasStackTraceContaining("fora de question_skill");
    }

    @Test
    void abortsWhenQuestionSlugIsDuplicated() throws Exception {
        String url = freshDatabase();
        migrate(url, "1");
        insertSubjectAndSkill(url);

        try (Connection connection = DriverManager.getConnection(url, "postgres", "");
             Statement statement = connection.createStatement()) {
            UUID skillId = firstSkillId(connection);
            for (int i = 0; i < 2; i++) {
                UUID questionId = UUID.randomUUID();
                statement.executeUpdate("""
                        insert into question (id, skill_id, type, difficulty, slug)
                        values ('%s', '%s', 'numeric', 'easy', 'q-duplicada')
                        """.formatted(questionId, skillId));
                statement.executeUpdate("""
                        insert into question_skill (question_id, skill_id)
                        values ('%s', '%s')
                        """.formatted(questionId, skillId));
            }
        }

        assertThatThrownBy(() -> migrate(url, null))
                .isInstanceOf(FlywayException.class)
                .hasStackTraceContaining("slug(s) de questão duplicado(s)");
    }

    @Test
    void abortsWhenSubjectSlugIsDuplicated() throws Exception {
        String url = freshDatabase();
        migrate(url, "1");
        insertSubjectAndSkill(url);

        try (Connection connection = DriverManager.getConnection(url, "postgres", "");
             Statement statement = connection.createStatement()) {
            statement.executeUpdate("""
                    insert into content_node
                        (id, parent_id, type, title, slug, discipline, order_index)
                    values ('%s', null, 'subject', 'Fundamentos', 'fundamentos',
                            'mathematics', 2)
                    """.formatted(UUID.randomUUID()));
        }

        assertThatThrownBy(() -> migrate(url, null))
                .isInstanceOf(FlywayException.class)
                .hasStackTraceContaining("subject(s) duplicado(s)");
    }

    @Test
    void doesNotBaselineANonEmptySchemaWithoutHistory() throws Exception {
        String url = freshDatabase();

        try (Connection connection = DriverManager.getConnection(url, "postgres", "");
             Statement statement = connection.createStatement()) {
            statement.execute("CREATE TABLE legacy_marker (id INT PRIMARY KEY)");
        }

        assertThatThrownBy(() -> migrate(url, null))
                .isInstanceOf(FlywayException.class)
                .hasMessageContaining("non-empty");
    }

    private String freshDatabase() {
        try {
            return EmbeddedPostgresSupport.createDatabase();
        } catch (IOException | SQLException e) {
            throw new IllegalStateException("Falha ao criar banco de teste", e);
        }
    }

    private void migrate(String url, String target) {
        var configuration = Flyway.configure()
                .dataSource(url, "postgres", "")
                .locations("classpath:db/migration");
        if (target != null) {
            configuration.target(target);
        }
        configuration.load().migrate();
    }

    private void insertSubjectAndSkill(String url) throws SQLException {
        UUID subjectId = UUID.randomUUID();
        UUID skillId = UUID.randomUUID();
        try (Connection connection = DriverManager.getConnection(url, "postgres", "");
             Statement statement = connection.createStatement()) {
            statement.executeUpdate("""
                    insert into content_node
                        (id, parent_id, type, title, slug, discipline, order_index)
                    values ('%s', null, 'subject', 'Fundamentos', 'fundamentos', 'mathematics', 1)
                    """.formatted(subjectId));
            statement.executeUpdate("""
                    insert into skill
                        (id, content_node_id, code, name, description, order_index)
                    values ('%s', '%s', 'nat-v2', 'Adição', 'Somar', 101)
                    """.formatted(skillId, subjectId));
        }
    }

    private UUID firstSkillId(Connection connection) throws SQLException {
        try (Statement statement = connection.createStatement();
             ResultSet rs = statement.executeQuery("select id from skill limit 1")) {
            assertThat(rs.next()).isTrue();
            return rs.getObject(1, UUID.class);
        }
    }
}
