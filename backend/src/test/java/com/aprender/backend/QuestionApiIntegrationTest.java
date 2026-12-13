package com.aprender.backend;

import static org.assertj.core.api.Assertions.assertThat;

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
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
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
    void subjectsAreOrderedAndSkillsExposeAggregatesAndContext() {
        UUID subjectId = saveSubject(5);
        UUID skillId = saveSkill(subjectId, 2);
        saveNumericQuestion(skillId, "easy", "ordenacao-easy-" + skillId, 8);
        saveNumericQuestion(skillId, "medium", "ordenacao-medium-" + skillId, 15);

        ResponseEntity<JsonNode> response = client().get()
                .uri("/api/v1/subjects")
                .retrieve()
                .toEntity(JsonNode.class);

        assertThat(response.getStatusCode().value()).isEqualTo(200);
        assertThat(response.getHeaders().getETag()).isNotBlank();
        assertThat(response.getHeaders().getCacheControl()).contains("must-revalidate");

        JsonNode subjects = response.getBody();
        assertThat(subjects).isNotNull();
        for (int i = 1; i < subjects.size(); i++) {
            String previous = sortKey(subjects.get(i - 1));
            String current = sortKey(subjects.get(i));
            assertThat(previous.compareTo(current)).isLessThanOrEqualTo(0);
        }

        SkillDTO[] skills = client().get()
                .uri("/api/v1/subjects/{slug}/skills", subjectSlug(subjectId))
                .retrieve()
                .body(SkillDTO[].class);
        assertThat(skills).hasSize(1);
        assertThat(skills[0].getQuestionCount()).isEqualTo(2);
        assertThat(skills[0].getDifficultyCounts())
                .containsEntry("easy", 1L)
                .containsEntry("medium", 1L);
        assertThat(skills[0].getSubjectId()).isEqualTo(subjectId);
        assertThat(skills[0].getSubjectTitle()).isNotBlank();
        assertThat(skills[0].getDiscipline()).isEqualTo("mathematics");

        SkillDTO direct = client().get()
                .uri("/api/v1/skills/{skillId}", skillId)
                .retrieve()
                .body(SkillDTO.class);
        assertThat(direct).isNotNull();
        assertThat(direct.getId()).isEqualTo(skillId);
        assertThat(direct.getSubjectSlug()).isEqualTo(subjectSlug(subjectId));
    }

    @Test
    void practiceSessionRespectsLimitAndDifficultyWithoutLeakingTheAnswerKey() {
        UUID subjectId = saveSubject(1);
        UUID skillId = saveSkill(subjectId, 1);
        saveNumericQuestion(skillId, "easy", "sessao-easy-1-" + skillId, 8);
        saveNumericQuestion(skillId, "easy", "sessao-easy-2-" + skillId, 9);
        saveNumericQuestion(skillId, "medium", "sessao-medium-" + skillId, 15);

        String body = client().get()
                .uri("/api/v1/skills/{skillId}/practice-session?limit=1&difficulty=easy", skillId)
                .retrieve()
                .body(String.class);
        JsonNode session = new ObjectMapper().readTree(body);
        assertThat(session.get("skillId").asString()).isEqualTo(skillId.toString());
        assertThat(session.get("limit").asInt()).isEqualTo(1);
        assertThat(session.get("availableCount").asLong()).isEqualTo(2);
        assertThat(session.get("items").size()).isEqualTo(1);
        JsonNode item = session.get("items").get(0);
        assertThat(item.has("questionVersionId")).isTrue();
        assertThat(item.has("versionNumber")).isTrue();
        assertThat(item.has("correctAnswer")).isFalse();
        assertThat(item.has("explanation")).isFalse();
        for (JsonNode option : item.get("options")) {
            assertThat(option.has("isCorrect")).isFalse();
        }

        JsonNode all = new ObjectMapper().readTree(client().get()
                .uri("/api/v1/skills/{skillId}/practice-session?limit=50", skillId)
                .retrieve()
                .body(String.class));
        assertThat(all.get("items").size()).isEqualTo(3);
        assertThat(all.get("availableCount").asLong()).isEqualTo(3);
    }

    @Test
    void attemptUsesQuestionSkillAndTheInformedVersion() {
        UUID subjectId = saveSubject(1);
        UUID primarySkillId = saveSkill(subjectId, 1);
        UUID secondarySkillId = saveSkill(subjectId, 2);
        Fixture fixture = saveMultipleChoiceQuestion(
                primarySkillId, List.of(primarySkillId, secondarySkillId), "easy");

        QuestionDTO[] bySecondary = client().get()
                .uri("/api/v1/skills/{skillId}/practice-session", secondarySkillId)
                .retrieve()
                .body(com.aprender.backend.dto.PracticeSessionDTO.class)
                .getItems()
                .toArray(QuestionDTO[]::new);
        assertThat(bySecondary).hasSize(1);
        assertThat(bySecondary[0].getQuestionVersionId()).isEqualTo(fixture.versionId());

        QuestionAttemptResponse correct = postAttempt(
                secondarySkillId, fixture.questionId(), "b", fixture.versionId());
        assertThat(correct.isCorrect()).isTrue();
        assertThat(correct.getCorrectAnswer()).isEqualTo("b");
        assertThat(correct.getQuestionVersionId()).isEqualTo(fixture.versionId());
        assertThat(correct.getVersionNumber()).isEqualTo(1);

        Fixture other = saveMultipleChoiceQuestion(primarySkillId, List.of(primarySkillId), "easy");
        ApiProblem mismatch = postAttemptProblem(
                secondarySkillId, fixture.questionId(), "b", other.versionId());
        assertThat(mismatch.status()).isEqualTo(400);
        assertThat(mismatch.code()).isEqualTo("QUESTION_VERSION_MISMATCH");

        ApiProblem required = postAttemptProblem(
                secondarySkillId, fixture.questionId(), "b", null);
        assertThat(required.status()).isEqualTo(400);
        assertThat(required.code()).isEqualTo("QUESTION_VERSION_REQUIRED");

        UUID unrelatedSkillId = saveSkill(subjectId, 3);
        ApiProblem notLinked = postAttemptProblem(
                unrelatedSkillId, fixture.questionId(), "b", fixture.versionId());
        assertThat(notLinked.status()).isEqualTo(404);
        assertThat(notLinked.code()).isEqualTo("QUESTION_NOT_FOUND");
    }

    @Test
    void errorsUseProblemJsonWithStableCodesAndNoInternalDetail() {
        UUID subjectId = saveSubject(1);
        UUID skillWithoutLesson = saveSkill(subjectId, 1);

        ApiProblem unknownSkill = getProblem(
                "/api/v1/skills/" + UUID.randomUUID() + "/practice-session");
        assertThat(unknownSkill.status()).isEqualTo(404);
        assertThat(unknownSkill.code()).isEqualTo("SKILL_NOT_FOUND");
        assertThat(unknownSkill.contentType()).isEqualTo(MediaType.APPLICATION_PROBLEM_JSON);

        ApiProblem unknownSubject = getProblem("/api/v1/subjects/nao-existe/skills");
        assertThat(unknownSubject.status()).isEqualTo(404);
        assertThat(unknownSubject.code()).isEqualTo("SUBJECT_NOT_FOUND");

        ApiProblem noLesson = getProblem(
                "/api/v1/skills/" + skillWithoutLesson + "/lesson");
        assertThat(noLesson.status()).isEqualTo(404);
        assertThat(noLesson.code()).isEqualTo("LESSON_NOT_FOUND");

        ApiProblem invalidLimit = getProblem(
                "/api/v1/skills/" + skillWithoutLesson + "/practice-session?limit=0");
        assertThat(invalidLimit.status()).isEqualTo(400);
        assertThat(invalidLimit.code()).isEqualTo("INVALID_LIMIT");

        ApiProblem invalidDifficulty = getProblem(
                "/api/v1/skills/" + skillWithoutLesson + "/practice-session?difficulty=expert");
        assertThat(invalidDifficulty.status()).isEqualTo(400);
        assertThat(invalidDifficulty.code()).isEqualTo("UNKNOWN_DIFFICULTY");

        assertThat(unknownSkill.body())
                .contains("\"type\":\"urn:aprender:problem:SKILL_NOT_FOUND\"")
                .contains("\"code\":\"SKILL_NOT_FOUND\"")
                .doesNotContain("Exception")
                .doesNotContain("at com.aprender");
    }

    @Test
    void contentEtagReturns304AndPracticeResponsesAreNoStore() {
        UUID subjectId = saveSubject(1);
        UUID skillId = saveSkill(subjectId, 1);
        Fixture fixture = saveMultipleChoiceQuestion(skillId, List.of(skillId), "easy");

        ResponseEntity<String> first = client().get()
                .uri("/api/v1/subjects/{slug}/skills", subjectSlug(subjectId))
                .retrieve()
                .toEntity(String.class);
        assertThat(first.getStatusCode().value()).isEqualTo(200);
        String etag = first.getHeaders().getETag();
        assertThat(etag).isNotBlank();

        ResponseEntity<String> second = client().get()
                .uri("/api/v1/subjects/{slug}/skills", subjectSlug(subjectId))
                .header(HttpHeaders.IF_NONE_MATCH, etag)
                .retrieve()
                .toEntity(String.class);
        assertThat(second.getStatusCode().value()).isEqualTo(304);
        assertThat(second.getHeaders().getETag()).isEqualTo(etag);

        ResponseEntity<String> session = client().get()
                .uri("/api/v1/skills/{skillId}/practice-session", skillId)
                .retrieve()
                .toEntity(String.class);
        assertThat(session.getHeaders().getCacheControl()).contains("no-store");

        ResponseEntity<QuestionAttemptResponse> attempt = client().post()
                .uri("/api/v1/skills/{skillId}/questions/{questionId}/attempt",
                        skillId, fixture.questionId())
                .body(new QuestionAttemptRequest("b", fixture.versionId()))
                .retrieve()
                .toEntity(QuestionAttemptResponse.class);
        assertThat(attempt.getHeaders().getCacheControl()).contains("no-store");
    }

    /* ---------- fixtures ---------- */

    private record Fixture(UUID questionId, UUID versionId) {}

    private UUID saveSubject(int orderIndex) {
        UUID subjectId = UUID.randomUUID();
        contentNodeRepository.save(new ContentNode(
                subjectId, null, "subject", "Fundamentos " + subjectId,
                "fund-" + subjectId, "mathematics", orderIndex));
        return subjectId;
    }

    private UUID saveSkill(UUID subjectId, int orderIndex) {
        UUID skillId = UUID.randomUUID();
        skillRepository.save(new Skill(
                skillId, subjectId, "nat-" + skillId,
                "Adição " + skillId, "Somar números", 100 + orderIndex));
        return skillId;
    }

    private String subjectSlug(UUID subjectId) {
        return contentNodeRepository.findById(subjectId).orElseThrow().getSlug();
    }

    private String sortKey(JsonNode subject) {
        return subject.get("discipline").asString() + ":"
                + String.format("%05d", subject.get("orderIndex").asInt());
    }

    private Fixture saveMultipleChoiceQuestion(
            UUID primarySkillId, List<UUID> skillIds, String difficulty) {
        UUID questionId = UUID.randomUUID();
        UUID versionId = UUID.randomUUID();
        inTransaction(() -> {
            questionRepository.save(new Question(
                    questionId, primarySkillId, "multiple_choice", difficulty,
                    "mc-" + questionId));
            for (UUID skillId : skillIds) {
                questionSkillRepository.save(new QuestionSkill(questionId, skillId));
            }
            questionVersionRepository.save(new QuestionVersion(
                    versionId, questionId, 1, "Quanto é 2 + 3?",
                    "{\"type\":\"exact_text\",\"value\":\"b\"}",
                    "2 + 3 = 5.", OffsetDateTime.now(), true));
            questionOptionRepository.save(new QuestionOption(
                    UUID.randomUUID(), versionId, "a", "$4$", false, "contou um a menos"));
            questionOptionRepository.save(new QuestionOption(
                    UUID.randomUUID(), versionId, "b", "$5$", true, null));
        });
        return new Fixture(questionId, versionId);
    }

    private void saveNumericQuestion(UUID skillId, String difficulty, String slug, int answer) {
        UUID questionId = UUID.randomUUID();
        inTransaction(() -> {
            questionRepository.save(new Question(
                    questionId, skillId, "numeric", difficulty, slug));
            questionSkillRepository.save(new QuestionSkill(questionId, skillId));
            questionVersionRepository.save(new QuestionVersion(
                    UUID.randomUUID(), questionId, 1,
                    "Qual é o resultado?",
                    "{\"type\":\"exact_integer\",\"value\":" + answer + "}",
                    "Resposta: " + answer + ".", OffsetDateTime.now(), true));
        });
    }

    private QuestionAttemptResponse postAttempt(
            UUID skillId, UUID questionId, String answer, UUID versionId) {
        return client().post()
                .uri("/api/v1/skills/{skillId}/questions/{questionId}/attempt",
                        skillId, questionId)
                .body(new QuestionAttemptRequest(answer, versionId))
                .retrieve()
                .body(QuestionAttemptResponse.class);
    }

    private ApiProblem postAttemptProblem(
            UUID skillId, UUID questionId, String answer, UUID versionId) {
        try {
            postAttempt(skillId, questionId, answer, versionId);
            throw new AssertionError("esperava erro HTTP");
        } catch (RestClientResponseException error) {
            return new ApiProblem(
                    error.getStatusCode().value(),
                    error.getResponseHeaders().getContentType(),
                    codeOf(error.getResponseBodyAsString()),
                    error.getResponseBodyAsString());
        }
    }

    private ApiProblem getProblem(String uri) {
        try {
            client().get().uri(uri).retrieve().body(String.class);
            throw new AssertionError("esperava erro HTTP em " + uri);
        } catch (RestClientResponseException error) {
            return new ApiProblem(
                    error.getStatusCode().value(),
                    error.getResponseHeaders().getContentType(),
                    codeOf(error.getResponseBodyAsString()),
                    error.getResponseBodyAsString());
        }
    }

    private String codeOf(String body) {
        try {
            return new ObjectMapper().readTree(body).get("code").asString();
        } catch (Exception e) {
            return "";
        }
    }

    private void inTransaction(Runnable action) {
        new TransactionTemplate(transactionManager).executeWithoutResult(status -> action.run());
    }

    private record ApiProblem(int status, MediaType contentType, String code, String body) {}
}
