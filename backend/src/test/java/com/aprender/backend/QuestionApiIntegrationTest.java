package com.aprender.backend;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;

import com.aprender.backend.domain.ContentNode;
import com.aprender.backend.domain.Question;
import com.aprender.backend.domain.QuestionOption;
import com.aprender.backend.domain.QuestionSkill;
import com.aprender.backend.domain.QuestionVersion;
import com.aprender.backend.domain.Skill;
import com.aprender.backend.dto.QuestionAttemptRequest;
import com.aprender.backend.dto.QuestionAttemptResponse;
import com.aprender.backend.dto.QuestionDTO;
import com.aprender.backend.dto.SkillDTO;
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
import org.junit.jupiter.api.function.Executable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.support.TransactionTemplate;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class QuestionApiIntegrationTest {

    @DynamicPropertySource
    static void postgresProperties(DynamicPropertyRegistry registry) {
        EmbeddedPostgresSupport.register(registry);
    }

    @LocalServerPort
    private int port;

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

    private RestClient client() {
        return RestClient.create("http://localhost:" + port);
    }

    @Test
    void filtersQuestionsByDifficultyAndExposesDifficultyCounts() {
        UUID subjectId = UUID.randomUUID();
        contentNodeRepository.save(new ContentNode(
                subjectId, null, "subject", "Fundamentos", "fundamentos-api", "mathematics", 1));

        UUID skillId = UUID.randomUUID();
        skillRepository.save(new Skill(
                skillId, subjectId, "nat-add-api",
                "Adição de um dígito", "Somar números de um dígito", 101));

        UUID easyId = saveNumericQuestion(skillId, "easy", "nat-add-api-easy", 8);
        UUID mediumId = saveNumericQuestion(skillId, "medium", "nat-add-api-medium", 15);

        QuestionDTO[] easy = client().get()
                .uri("/api/skills/{skillId}/questions?difficulty=easy", skillId)
                .retrieve()
                .body(QuestionDTO[].class);
        assertThat(easy).hasSize(1);
        assertThat(easy[0].getId()).isEqualTo(easyId);
        assertThat(easy[0].getDifficulty()).isEqualTo("easy");

        QuestionDTO[] medium = client().get()
                .uri("/api/skills/{skillId}/questions?difficulty=medium", skillId)
                .retrieve()
                .body(QuestionDTO[].class);
        assertThat(medium).hasSize(1);
        assertThat(medium[0].getId()).isEqualTo(mediumId);
        assertThat(medium[0].getDifficulty()).isEqualTo("medium");

        QuestionDTO[] hard = client().get()
                .uri("/api/skills/{skillId}/questions?difficulty=hard", skillId)
                .retrieve()
                .body(QuestionDTO[].class);
        assertThat(hard).isEmpty();

        SkillDTO[] skills = client().get()
                .uri("/api/subjects/{subjectId}/skills", subjectId)
                .retrieve()
                .body(SkillDTO[].class);
        assertThat(skills).hasSize(1);
        assertThat(skills[0].getQuestionCount()).isEqualTo(2);
        assertThat(skills[0].getDifficultyCounts())
                .containsEntry("easy", 1L)
                .containsEntry("medium", 1L);
    }

    @Test
    void correctsMultipleChoiceAndHidesTheAnswerKeyBeforeAttempt() {
        UUID skillId = saveSkill();
        UUID questionId = saveMultipleChoiceQuestion(skillId, "mc-" + skillId);

        String body = client().get()
                .uri("/api/skills/{skillId}/questions", skillId)
                .retrieve()
                .body(String.class);
        JsonNode listed = new ObjectMapper().readTree(body);
        assertThat(listed.size()).isEqualTo(1);
        JsonNode question = listed.get(0);
        assertThat(question.has("correctAnswer")).isFalse();
        assertThat(question.has("explanation")).isFalse();
        assertThat(question.get("options").size()).isEqualTo(2);
        assertThat(question.get("options").get(0).has("isCorrect")).isFalse();

        QuestionAttemptResponse correct = postAttempt(skillId, questionId, "b");
        assertThat(correct.isCorrect()).isTrue();
        assertThat(correct.getCorrectAnswer()).isEqualTo("b");
        assertThat(correct.getExplanation()).isEqualTo("2 + 3 = 5.");

        QuestionAttemptResponse wrong = postAttempt(skillId, questionId, "a");
        assertThat(wrong.isCorrect()).isFalse();
        assertThat(wrong.getCorrectAnswer()).isEqualTo("b");
    }

    @Test
    void rejectsInvalidAnswersAndUnknownRelations() {
        UUID skillId = saveSkill();
        UUID questionId = saveMultipleChoiceQuestion(skillId, "val-" + skillId);
        UUID otherSkillId = saveSkill();

        assertStatus(400, () -> postAttempt(skillId, questionId, "   "));
        assertStatus(400, () -> postAttempt(skillId, questionId, "a".repeat(201)));
        assertStatus(400, () -> postAttempt(skillId, questionId, null));
        assertStatus(404, () -> postAttempt(otherSkillId, questionId, "b"));
        assertStatus(404, () -> postAttempt(skillId, UUID.randomUUID(), "b"));
        assertStatus(400, () -> client().get()
                .uri("/api/skills/{skillId}/questions?difficulty=expert", skillId)
                .retrieve()
                .body(String.class));
    }

    @Test
    void listUsesTheVersionMarkedAsCurrent() {
        UUID skillId = saveSkill();
        UUID questionId = UUID.randomUUID();
        inTransaction(() -> {
            questionRepository.save(new Question(
                    questionId, skillId, "numeric", "easy", "ver-" + questionId));
            questionSkillRepository.save(new QuestionSkill(questionId, skillId));
            questionVersionRepository.save(new QuestionVersion(
                    UUID.randomUUID(), questionId, 1, "Enunciado V1", numericAnswer(7),
                    "Explicação V1", OffsetDateTime.now(), true));
            questionVersionRepository.save(new QuestionVersion(
                    UUID.randomUUID(), questionId, 2, "Enunciado V2", numericAnswer(8),
                    "Explicação V2", OffsetDateTime.now(), false));
        });

        QuestionDTO[] questions = client().get()
                .uri("/api/skills/{skillId}/questions", skillId)
                .retrieve()
                .body(QuestionDTO[].class);
        assertThat(questions).hasSize(1);
        assertThat(questions[0].getStatement()).isEqualTo("Enunciado V1");
    }

    private UUID saveSkill() {
        UUID subjectId = UUID.randomUUID();
        contentNodeRepository.save(new ContentNode(
                subjectId, null, "subject", "Fundamentos",
                "fund-" + subjectId, "mathematics", 1));
        UUID skillId = UUID.randomUUID();
        skillRepository.save(new Skill(
                skillId, subjectId, "nat-" + skillId,
                "Adição", "Somar números", 101));
        return skillId;
    }

    private UUID saveMultipleChoiceQuestion(UUID skillId, String slug) {
        UUID questionId = UUID.randomUUID();
        UUID versionId = UUID.randomUUID();
        inTransaction(() -> {
            questionRepository.save(new Question(
                    questionId, skillId, "multiple_choice", "easy", slug));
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
        return questionId;
    }

    private QuestionAttemptResponse postAttempt(UUID skillId, UUID questionId, String answer) {
        return client().post()
                .uri("/api/skills/{skillId}/questions/{questionId}/attempt", skillId, questionId)
                .body(new QuestionAttemptRequest(answer))
                .retrieve()
                .body(QuestionAttemptResponse.class);
    }

    private void assertStatus(int expected, Executable call) {
        RestClientResponseException error = assertThrows(RestClientResponseException.class, call);
        assertThat(error.getStatusCode().value()).isEqualTo(expected);
    }

    private String numericAnswer(int value) {
        return "{\"type\":\"exact_integer\",\"value\":" + value + "}";
    }

    private UUID saveNumericQuestion(UUID skillId, String difficulty, String slug, int answer) {
        UUID questionId = UUID.randomUUID();
        inTransaction(() -> {
            questionRepository.save(new Question(
                    questionId, skillId, "numeric", difficulty, slug));
            questionSkillRepository.save(new QuestionSkill(questionId, skillId));
            questionVersionRepository.save(new QuestionVersion(
                    UUID.randomUUID(), questionId, 1,
                    "Qual é o resultado?",
                    "{\"type\":\"exact_integer\",\"value\":" + answer + "}",
                    "Resposta: " + answer + ".",
                    OffsetDateTime.now(), true));
        });
        return questionId;
    }

    private void inTransaction(Runnable action) {
        new TransactionTemplate(transactionManager).executeWithoutResult(status -> action.run());
    }
}
