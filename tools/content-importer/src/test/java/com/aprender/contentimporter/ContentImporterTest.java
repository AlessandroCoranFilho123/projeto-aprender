package com.aprender.contentimporter;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import io.zonky.test.db.postgres.embedded.EmbeddedPostgres;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

/**
 * Protege a importação de conteúdo de ponta a ponta (TST-02).
 *
 * <p>O importador usa SQL específico do PostgreSQL (ON CONFLICT, JSONB), então
 * o teste roda no PostgreSQL embutido do Zonky contra um schema espelho da
 * migração V1 do backend. O fluxo é executado duas vezes para provar a
 * idempotência dos upserts.</p>
 */
class ContentImporterTest {

    private static EmbeddedPostgres postgres;
    private static String jdbcUrl;

    @TempDir
    static Path tempDir;

    @BeforeAll
    static void startDatabase() throws Exception {
        postgres = EmbeddedPostgres.builder()
                .setRegisterShutdownHook(true)
                .start();
        jdbcUrl = postgres.getJdbcUrl("postgres", "postgres");
        applySchema();

        System.setProperty("content.root", tempDir.resolve("content").toString());
        System.setProperty("db.url", jdbcUrl);
        System.setProperty("db.user", "postgres");
        System.setProperty("db.pass", "");

        writeContentPack(tempDir.resolve("content"));
    }

    @AfterAll
    static void clearContentProperties() {
        System.clearProperty("content.root");
        System.clearProperty("db.url");
        System.clearProperty("db.user");
        System.clearProperty("db.pass");
    }

    @Test
    void importsThePackIsIdempotentAndReimportsUpdates() throws Exception {
        ContentImporter importer = new ContentImporter();
        importer.run();

        assertImportedContent();

        importer.run();

        assertImportedContent();

        Path subjectDir = tempDir.resolve("content")
                .resolve("mathematics")
                .resolve("fundamentos");
        writeSkills(subjectDir, "Adição atualizada");
        writeQuestions(subjectDir, "Quanto é 4 + 3?", "a");

        importer.run();

        try (Connection conn = DriverManager.getConnection(jdbcUrl, "postgres", "")) {
            assertRowCounts(conn);

            try (Statement statement = conn.createStatement();
                 ResultSet rs = statement.executeQuery(
                         "select name from skill where code = 'test-add'")) {
                assertTrue(rs.next());
                assertEquals("Adição atualizada", rs.getString("name"));
            }

            try (Statement statement = conn.createStatement();
                 ResultSet rs = statement.executeQuery("""
                         select qv.statement_md, qv.answer_json #>> '{}' as answer_value
                         from question q
                         join question_version qv on qv.question_id = q.id
                         where q.slug = 'q-mc-1'
                         """)) {
                assertTrue(rs.next());
                assertEquals("Quanto é 4 + 3?", rs.getString("statement_md"));
                assertEquals("a", rs.getString("answer_value"));
            }

            try (Statement statement = conn.createStatement();
                 ResultSet rs = statement.executeQuery("""
                         select option_id, is_correct
                         from question_option
                         order by option_id
                         """)) {
                assertTrue(rs.next());
                assertEquals("a", rs.getString("option_id"));
                assertTrue(rs.getBoolean("is_correct"));

                assertTrue(rs.next());
                assertEquals("b", rs.getString("option_id"));
                assertFalse(rs.getBoolean("is_correct"));
            }
        }
    }

    private static void assertImportedContent() throws SQLException {
        try (Connection conn = DriverManager.getConnection(jdbcUrl, "postgres", "")) {
            assertRowCounts(conn);

            UUID expectedNode = UUID.nameUUIDFromBytes(
                    "mathematics::fundamentos".getBytes(StandardCharsets.UTF_8));
            assertEquals(expectedNode, uuid(conn,
                    "select id from content_node where slug = 'fundamentos'"));

            UUID expectedSkill = UUID.nameUUIDFromBytes(
                    "test-add".getBytes(StandardCharsets.UTF_8));
            assertEquals(expectedSkill, uuid(conn,
                    "select id from skill where code = 'test-add'"));

            try (Statement statement = conn.createStatement();
                 ResultSet rs = statement.executeQuery(
                         "select title, content_markdown from lesson")) {
                assertTrue(rs.next());
                assertEquals("Adição de um dígito", rs.getString("title"));
                assertTrue(rs.getString("content_markdown").contains("Some os números."));
                assertFalse(rs.getString("content_markdown").contains("---"));
            }

            try (Statement statement = conn.createStatement();
                 ResultSet rs = statement.executeQuery("""
                         select q.type, qv.answer_json->>'type' as answer_type,
                                qv.answer_json->>'value' as answer_value, qv.is_current
                         from question q
                         join question_version qv on qv.question_id = q.id
                         where q.slug = 'q-num-1'
                         """)) {
                assertTrue(rs.next());
                assertEquals("numeric", rs.getString("type"));
                assertEquals("exact_value", rs.getString("answer_type"));
                assertEquals("1/2", rs.getString("answer_value"));
                assertTrue(rs.getBoolean("is_current"));
            }

            try (Statement statement = conn.createStatement();
                 ResultSet rs = statement.executeQuery("""
                         select option_id, is_correct, common_error
                         from question_option
                         order by option_id
                         """)) {
                assertTrue(rs.next());
                assertEquals("a", rs.getString("option_id"));
                assertFalse(rs.getBoolean("is_correct"));
                assertEquals("contou um a menos", rs.getString("common_error"));

                assertTrue(rs.next());
                assertEquals("b", rs.getString("option_id"));
                assertTrue(rs.getBoolean("is_correct"));
            }
        }
    }

    private static void assertRowCounts(Connection conn) throws SQLException {
        assertEquals(1, count(conn, "content_node"));
        assertEquals(2, count(conn, "skill"));
        assertEquals(1, count(conn, "skill_prerequisite"));
        assertEquals(1, count(conn, "lesson"));
        assertEquals(3, count(conn, "question"));
        assertEquals(3, count(conn, "question_version"));
        assertEquals(4, count(conn, "question_skill"));
        assertEquals(2, count(conn, "question_option"));
    }

    private static int count(Connection conn, String table) throws SQLException {
        try (Statement statement = conn.createStatement();
             ResultSet rs = statement.executeQuery("select count(*) from " + table)) {
            assertTrue(rs.next());
            return rs.getInt(1);
        }
    }

    private static UUID uuid(Connection conn, String sql) throws SQLException {
        try (Statement statement = conn.createStatement();
             ResultSet rs = statement.executeQuery(sql)) {
            assertTrue(rs.next());
            return (UUID) rs.getObject(1);
        }
    }

    private static void applySchema() throws SQLException, IOException {
        String schema = readResource("/schema.sql");
        List<String> statements = new ArrayList<>();
        for (String chunk : schema.split(";")) {
            if (!chunk.isBlank()) {
                statements.add(chunk);
            }
        }
        try (Connection conn = DriverManager.getConnection(jdbcUrl, "postgres", "");
             Statement statement = conn.createStatement()) {
            for (String sql : statements) {
                statement.execute(sql);
            }
        }
    }

    private static String readResource(String name) throws IOException {
        try (InputStream is = ContentImporterTest.class.getResourceAsStream(name)) {
            if (is == null) {
                throw new IOException("Recurso de teste não encontrado: " + name);
            }
            return new String(is.readAllBytes(), StandardCharsets.UTF_8);
        }
    }

    private static void writeContentPack(Path contentRoot) throws IOException {
        Path subjectDir = contentRoot.resolve("mathematics").resolve("fundamentos");
        Files.createDirectories(subjectDir.resolve("lessons"));
        Files.createDirectories(subjectDir.resolve("questions"));

        writeSkills(subjectDir, "Adição");
        writeQuestions(subjectDir, "Quanto é 2 + 3?", "b");

        Files.writeString(subjectDir.resolve("lessons").resolve("01-adicao.md"), """
                ---
                title: Adição de um dígito
                skill: test-add
                ---

                # Adição

                Some os números.
                """);
    }

    private static void writeSkills(Path subjectDir, String addName) throws IOException {
        Files.writeString(subjectDir.resolve("skills.yml"), """
                discipline: mathematics
                subject: fundamentos
                title: Fundamentos de Matemática
                description: Pack de teste do importador
                order_index: 1
                skills:
                  - id: test-add
                    name: %s
                    description: Somar números
                    order_index: 101
                  - id: test-sub
                    name: Subtração
                    description: Subtrair números
                    order_index: 102
                    prerequisites:
                      - test-add
                """.formatted(addName));
    }

    private static void writeQuestions(Path subjectDir, String multipleChoiceStatement,
                                       String multipleChoiceAnswer) throws IOException {
        Files.writeString(subjectDir.resolve("questions").resolve("questoes.yml"), """
                questions:
                  - id: q-mc-1
                    type: multiple_choice
                    difficulty: easy
                    skills:
                      - test-add
                    statement: %s
                    options:
                      - id: a
                        text: "$4$"
                        common_error: contou um a menos
                      - id: b
                        text: "$5$"
                    answer: %s
                    explanation: 2 + 3 = 5.
                  - id: q-tf-1
                    type: true_false
                    difficulty: easy
                    skills:
                      - test-add
                    statement: 2 + 2 = 4.
                    answer: true
                    explanation: Correto.
                  - id: q-num-1
                    type: numeric
                    difficulty: medium
                    skills:
                      - test-add
                      - test-sub
                    statement: Quanto é 1/2?
                    answer:
                      type: exact_value
                      value: "1/2"
                    explanation: Metade.
                """.formatted(multipleChoiceStatement, multipleChoiceAnswer));
    }
}
