package com.aprender.backend;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import com.aprender.backend.domain.ContentNode;
import com.aprender.backend.domain.Question;
import com.aprender.backend.domain.QuestionOption;
import com.aprender.backend.domain.QuestionSkill;
import com.aprender.backend.domain.QuestionVersion;
import com.aprender.backend.domain.Skill;
import com.aprender.backend.dto.PracticeSessionDTO;
import com.aprender.backend.dto.QuestionAttemptRequest;
import com.aprender.backend.dto.QuestionAttemptResponse;
import com.aprender.backend.dto.QuestionDTO;
import com.aprender.backend.repository.ContentNodeRepository;
import com.aprender.backend.repository.QuestionOptionRepository;
import com.aprender.backend.repository.QuestionRepository;
import com.aprender.backend.repository.QuestionSkillRepository;
import com.aprender.backend.repository.QuestionVersionRepository;
import com.aprender.backend.repository.SkillRepository;
import com.aprender.backend.support.EmbeddedPostgresSupport;
import java.time.OffsetDateTime;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.support.TransactionTemplate;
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
    private QuestionVersionRepository questionVersionRepository;
    @Autowired
    private QuestionSkillRepository questionSkillRepository;
    @Autowired
    private QuestionOptionRepository questionOptionRepository;
    @Autowired
    private PlatformTransactionManager transactionManager;

    @DynamicPropertySource
    static void postgresProperties(DynamicPropertyRegistry registry) {
        EmbeddedPostgresSupport.register(registry);
    }

    @Test
    void flywayMigratesTheRealPostgresSchema() {
        String version = jdbcTemplate.queryForObject("select version()", String.class);
        assertThat(version).contains("PostgreSQL");

        Integer appliedMigrations = jdbcTemplate.queryForObject(
                "select count(*) from flyway_schema_history where success = true", Integer.class);
        assertThat(appliedMigrations).isGreaterThanOrEqualTo(2);

        String answerJsonType = jdbcTemplate.queryForObject("""
                select data_type from information_schema.columns
                where table_schema = 'public'
                  and table_name = 'question_version'
                  and column_name = 'answer_json'
                """, String.class);
        assertThat(answerJsonType).isEqualTo("jsonb");

        String createdAtType = jdbcTemplate.queryForObject("""
                select data_type from information_schema.columns
                where table_schema = 'public'
                  and table_name = 'question_version'
                  and column_name = 'created_at'
                """, String.class);
        assertThat(createdAtType).isEqualTo("timestamp with time zone");

        Integer primarySkillColumn = jdbcTemplate.queryForObject("""
                select count(*) from information_schema.columns
                where table_schema = 'public'
                  and table_name = 'question'
                  and column_name = 'primary_skill_id'
                """, Integer.class);
        assertThat(primarySkillColumn).isEqualTo(1);

        Integer publications = jdbcTemplate.queryForObject("""
                select count(*) from information_schema.tables
                where table_schema = 'public'
                  and table_name = 'catalog_publication'
                """, Integer.class);
        assertThat(publications).isEqualTo(1);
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
        UUID versionId = UUID.randomUUID();
        inTransaction(() -> {
            questionRepository.save(new Question(
                    questionId, skillId, "multiple_choice", "easy", "pg-mc-" + questionId));
            questionSkillRepository.save(new QuestionSkill(questionId, skillId));
            questionVersionRepository.save(new QuestionVersion(
                    versionId, questionId, 1, "Quanto é 2 + 3?",
                    "{\"type\":\"exact_text\",\"value\":\"b\"}",
                    "2 + 3 = 5.", OffsetDateTime.now(), true));
            questionOptionRepository.save(new QuestionOption(
                    UUID.randomUUID(), versionId, "a", "$4$", false, "contou um a menos"));
            questionOptionRepository.save(new QuestionOption(
                    UUID.randomUUID(), versionId, "b", "$5$", true, null));
        });

        RestClient client = RestClient.create("http://localhost:" + port);
        PracticeSessionDTO session = client.get()
                .uri("/api/v1/skills/{skillId}/practice-session?difficulty=easy", skillId)
                .retrieve()
                .body(PracticeSessionDTO.class);
        assertThat(session.getItems()).hasSize(1);
        assertThat(session.getItems().get(0).getStatement()).isEqualTo("Quanto é 2 + 3?");
        UUID displayedVersionId = session.getItems().get(0).getQuestionVersionId();
        assertThat(displayedVersionId).isEqualTo(versionId);

        QuestionAttemptResponse correct = client.post()
                .uri("/api/v1/skills/{skillId}/questions/{questionId}/attempt", skillId, questionId)
                .body(new QuestionAttemptRequest("b", displayedVersionId))
                .retrieve()
                .body(QuestionAttemptResponse.class);
        assertThat(correct.isCorrect()).isTrue();
        assertThat(correct.getCorrectAnswer()).isEqualTo("b");

        QuestionAttemptResponse wrong = client.post()
                .uri("/api/v1/skills/{skillId}/questions/{questionId}/attempt", skillId, questionId)
                .body(new QuestionAttemptRequest("a", displayedVersionId))
                .retrieve()
                .body(QuestionAttemptResponse.class);
        assertThat(wrong.isCorrect()).isFalse();
        assertThat(wrong.getCorrectAnswer()).isEqualTo("b");

        Integer options = jdbcTemplate.queryForObject(
                "select count(*) from question_option where question_version_id = ?",
                Integer.class, versionId);
        assertThat(options).isEqualTo(2);
    }

    @Test
    void databaseEnforcesPhase4Invariants() {
        UUID subjectId = UUID.randomUUID();
        contentNodeRepository.save(new ContentNode(
                subjectId, null, "subject", "Fundamentos",
                "pg-inv-" + subjectId, "mathematics", 1));

        UUID skillId = UUID.randomUUID();
        skillRepository.save(new Skill(
                skillId, subjectId, "pg-inv-" + skillId,
                "Invariantes", "Skill de teste", 101));

        UUID questionId = UUID.randomUUID();
        UUID versionId = UUID.randomUUID();
        inTransaction(() -> {
            questionRepository.save(new Question(
                    questionId, skillId, "numeric", "easy", "pg-inv-q-" + questionId));
            questionSkillRepository.save(new QuestionSkill(questionId, skillId));
            questionVersionRepository.save(new QuestionVersion(
                    versionId, questionId, 1, "Enunciado",
                    "{\"type\":\"exact_integer\",\"value\":7}",
                    "Sete.", OffsetDateTime.now(), true));
            jdbcTemplate.update(
                    "insert into lesson (id, skill_id, title, content_markdown, order_index) "
                            + "values (?, ?, ?, ?, ?)",
                    UUID.randomUUID(), skillId, "Lição", "Conteúdo", 1);
        });

        assertThatThrownBy(() -> jdbcTemplate.update(
                "insert into question_version "
                        + "(id, question_id, version_number, statement_md, answer_json, "
                        + " explanation_md, created_at, is_current) "
                        + "values (?, ?, 2, 'Outra', ?::jsonb, 'Outra.', now(), true)",
                UUID.randomUUID(), questionId, "{\"type\":\"exact_integer\",\"value\":8}"))
                .isInstanceOf(DataIntegrityViolationException.class);

        assertThatThrownBy(() -> jdbcTemplate.update(
                "insert into lesson (id, skill_id, title, content_markdown, order_index) "
                        + "values (?, ?, ?, ?, ?)",
                UUID.randomUUID(), skillId, "Outra lição", "Conteúdo", 2))
                .isInstanceOf(DataIntegrityViolationException.class);

        UUID orphanQuestionId = UUID.randomUUID();
        assertThatThrownBy(() -> jdbcTemplate.update(
                "insert into question (id, primary_skill_id, type, difficulty, slug) "
                        + "values (?, ?, 'numeric', 'easy', ?)",
                orphanQuestionId, skillId, "pg-orphan-" + orphanQuestionId))
                .isInstanceOf(DataIntegrityViolationException.class);

        assertThatThrownBy(() -> jdbcTemplate.update(
                "insert into question (id, primary_skill_id, type, difficulty, slug) "
                        + "values (?, ?, 'essay', 'easy', ?)",
                UUID.randomUUID(), skillId, "pg-type-" + UUID.randomUUID()))
                .isInstanceOf(DataIntegrityViolationException.class);

        assertThatThrownBy(() -> jdbcTemplate.update(
                "insert into catalog_publication "
                        + "(id, status, content_checksum, started_at, finished_at) "
                        + "values (?, 'pending', repeat('a', 64), now(), now())",
                UUID.randomUUID()))
                .isInstanceOf(DataIntegrityViolationException.class);

        assertThatThrownBy(() -> jdbcTemplate.update(
                "insert into question (id, primary_skill_id, type, difficulty, slug) "
                        + "values (?, ?, 'numeric', 'easy', ?)",
                UUID.randomUUID(), skillId, "pg-inv-q-" + questionId))
                .isInstanceOf(DataIntegrityViolationException.class);

        assertThatThrownBy(() -> jdbcTemplate.update(
                "insert into content_node "
                        + "(id, parent_id, type, title, slug, discipline, order_index) "
                        + "values (?, null, 'subject', 'Outro', ?, 'mathematics', 1)",
                UUID.randomUUID(), "pg-inv-" + subjectId))
                .isInstanceOf(DataIntegrityViolationException.class);

        assertThatThrownBy(() -> jdbcTemplate.update(
                "insert into content_node "
                        + "(id, parent_id, type, title, slug, discipline, order_index) "
                        + "values (?, null, 'subject', 'Negativo', ?, 'mathematics', -1)",
                UUID.randomUUID(), "pg-order-" + UUID.randomUUID()))
                .isInstanceOf(DataIntegrityViolationException.class);
    }

    private void inTransaction(Runnable action) {
        new TransactionTemplate(transactionManager).executeWithoutResult(status -> action.run());
    }
}
