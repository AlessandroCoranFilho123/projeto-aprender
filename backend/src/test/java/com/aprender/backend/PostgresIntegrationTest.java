package com.aprender.backend;

import static org.assertj.core.api.Assertions.assertThat;

import com.aprender.backend.domain.ContentNode;
import com.aprender.backend.domain.Question;
import com.aprender.backend.domain.QuestionOption;
import com.aprender.backend.domain.QuestionVersion;
import com.aprender.backend.domain.Skill;
import com.aprender.backend.dto.QuestionAttemptRequest;
import com.aprender.backend.dto.QuestionAttemptResponse;
import com.aprender.backend.dto.QuestionDTO;
import com.aprender.backend.repository.ContentNodeRepository;
import com.aprender.backend.repository.QuestionOptionRepository;
import com.aprender.backend.repository.QuestionRepository;
import com.aprender.backend.repository.SkillRepository;
import io.zonky.test.db.postgres.embedded.EmbeddedPostgres;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.web.client.RestClient;

/**
 * Protege schema, migrations e correção no PostgreSQL real (DB-03/TST-06).
 *
 * <p>Usa o PostgreSQL embutido do Zonky, já adotado pelo projeto no perfil
 * local. Diferente do H2 em modo de compatibilidade, este teste valida JSONB,
 * o SQL de migração e o dialeto que roda em produção, sem exigir Docker nem
 * mudar a suíte de testes padrão.</p>
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class PostgresIntegrationTest {

    private static EmbeddedPostgres postgres;

    @LocalServerPort
    private int port;

    @Autowired
    private JdbcTemplate jdbcTemplate;
    @Autowired
    private ContentNodeRepository contentNodeRepository;
    @Autowired
    private SkillRepository skillRepository;
    @Autowired
    private QuestionRepository questionRepository;
    @Autowired
    private QuestionOptionRepository questionOptionRepository;

    @DynamicPropertySource
    static void postgresProperties(DynamicPropertyRegistry registry) throws IOException {
        EmbeddedPostgres pg = startPostgres();
        registry.add("spring.datasource.url", () -> pg.getJdbcUrl("postgres", "postgres"));
        registry.add("spring.datasource.username", () -> "postgres");
        registry.add("spring.datasource.password", () -> "");
        registry.add("spring.datasource.driver-class-name", () -> "org.postgresql.Driver");
        registry.add("spring.flyway.enabled", () -> "true");
        registry.add("spring.jpa.hibernate.ddl-auto", () -> "validate");
    }

    private static synchronized EmbeddedPostgres startPostgres() throws IOException {
        if (postgres == null) {
            postgres = EmbeddedPostgres.builder()
                    .setRegisterShutdownHook(true)
                    .start();
        }
        return postgres;
    }

    @Test
    void flywayMigratesTheRealPostgresSchema() {
        String version = jdbcTemplate.queryForObject("select version()", String.class);
        assertThat(version).contains("PostgreSQL");

        Integer appliedMigrations = jdbcTemplate.queryForObject(
                "select count(*) from flyway_schema_history where success = true", Integer.class);
        assertThat(appliedMigrations).isGreaterThanOrEqualTo(1);

        String answerJsonType = jdbcTemplate.queryForObject("""
                select data_type from information_schema.columns
                where table_schema = 'public'
                  and table_name = 'question_version'
                  and column_name = 'answer_json'
                """, String.class);
        assertThat(answerJsonType).isEqualTo("jsonb");
    }

    @Test
    void correctsAttemptThroughApiOnRealPostgres() {
        UUID subjectId = UUID.randomUUID();
        contentNodeRepository.save(new ContentNode(
                subjectId, null, "subject", "Fundamentos",
                "pg-fund-" + subjectId, "mathematics", 1));

        UUID skillId = UUID.randomUUID();
        skillRepository.save(new Skill(
                skillId, subjectId, "pg-nat-" + skillId,
                "Adição", "Somar números", 101));

        UUID questionId = UUID.randomUUID();
        questionRepository.save(new Question(
                questionId, skillId, "multiple_choice", "easy", "pg-mc-" + questionId));

        UUID versionId = UUID.randomUUID();
        // O caminho de escrita de conteúdo em produção é o importador, que usa
        // JDBC com cast explícito para jsonb. O mapeamento JPA dessa coluna é
        // tratado na Fase 4 (DB-10); aqui o objetivo é validar schema e API.
        jdbcTemplate.update("""
                insert into question_version
                    (id, question_id, version_number, statement_md, answer_json,
                     explanation_md, created_at, is_current)
                values (?, ?, ?, ?, ?::jsonb, ?, ?, ?)
                """,
                versionId, questionId, 1, "Quanto é 2 + 3?",
                "{\"type\":\"exact_text\",\"value\":\"b\"}",
                "2 + 3 = 5.", LocalDateTime.now(), true);
        questionOptionRepository.save(new QuestionOption(
                UUID.randomUUID(), versionId, "a", "$4$", false, "contou um a menos"));
        questionOptionRepository.save(new QuestionOption(
                UUID.randomUUID(), versionId, "b", "$5$", true, null));

        RestClient client = RestClient.create("http://localhost:" + port);
        QuestionDTO[] questions = client.get()
                .uri("/api/skills/{skillId}/questions?difficulty=easy", skillId)
                .retrieve()
                .body(QuestionDTO[].class);
        assertThat(questions).hasSize(1);
        assertThat(questions[0].getStatement()).isEqualTo("Quanto é 2 + 3?");

        QuestionAttemptResponse correct = client.post()
                .uri("/api/skills/{skillId}/questions/{questionId}/attempt", skillId, questionId)
                .body(new QuestionAttemptRequest("b"))
                .retrieve()
                .body(QuestionAttemptResponse.class);
        assertThat(correct.isCorrect()).isTrue();
        assertThat(correct.getCorrectAnswer()).isEqualTo("b");

        QuestionAttemptResponse wrong = client.post()
                .uri("/api/skills/{skillId}/questions/{questionId}/attempt", skillId, questionId)
                .body(new QuestionAttemptRequest("a"))
                .retrieve()
                .body(QuestionAttemptResponse.class);
        assertThat(wrong.isCorrect()).isFalse();
        assertThat(wrong.getCorrectAnswer()).isEqualTo("b");

        Integer options = jdbcTemplate.queryForObject(
                "select count(*) from question_option where question_version_id = ?",
                Integer.class, versionId);
        assertThat(options).isEqualTo(2);
    }
}
