package com.aprender.backend.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import com.aprender.backend.domain.Question;
import com.aprender.backend.domain.QuestionOption;
import com.aprender.backend.domain.QuestionVersion;
import com.aprender.backend.dto.PracticeSessionDTO;
import com.aprender.backend.dto.QuestionAttemptResponse;
import com.aprender.backend.dto.QuestionDTO;
import com.aprender.backend.repository.QuestionOptionRepository;
import com.aprender.backend.repository.QuestionRepository;
import com.aprender.backend.repository.QuestionSkillRepository;
import com.aprender.backend.repository.QuestionVersionRepository;
import com.aprender.backend.repository.SkillRepository;
import com.aprender.backend.web.ApiException;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

/**
 * Protege as regras centrais de correção, versionamento e amostragem
 * (ADR-0012/0019). Testes unitários isolam a regra do banco; a persistência
 * real fica com os testes de integração com PostgreSQL embutido.
 */
class QuestionServiceTest {

    private QuestionRepository questionRepository;
    private QuestionVersionRepository questionVersionRepository;
    private QuestionOptionRepository questionOptionRepository;
    private QuestionSkillRepository questionSkillRepository;
    private SkillRepository skillRepository;
    private QuestionService service;

    private final UUID skillId = UUID.randomUUID();

    @BeforeEach
    void setUp() {
        questionRepository = mock(QuestionRepository.class);
        questionVersionRepository = mock(QuestionVersionRepository.class);
        questionOptionRepository = mock(QuestionOptionRepository.class);
        questionSkillRepository = mock(QuestionSkillRepository.class);
        skillRepository = mock(SkillRepository.class);
        service = new QuestionService(
                questionRepository, questionVersionRepository, questionOptionRepository,
                questionSkillRepository, skillRepository);
    }

    @Test
    void multipleChoiceAcceptsOnlyTheCorrectOption() {
        Question question = givenQuestion("multiple_choice");
        QuestionVersion version = givenVersion(question, "{\"type\":\"exact_text\",\"value\":\"b\"}");
        when(questionOptionRepository.findByQuestionVersionId(version.getId()))
                .thenReturn(List.of(
                        new QuestionOption(UUID.randomUUID(), version.getId(), "a", "$4$", false, null),
                        new QuestionOption(UUID.randomUUID(), version.getId(), "b", "$5$", true, null)));

        QuestionAttemptResponse correct = service.attempt(
                skillId, question.getId(), "b", version.getId());
        QuestionAttemptResponse wrong = service.attempt(
                skillId, question.getId(), "a", version.getId());

        assertThat(correct.isCorrect()).isTrue();
        assertThat(correct.getCorrectAnswer()).isEqualTo("b");
        assertThat(correct.getExplanation()).isEqualTo("Explicação da versão");
        assertThat(correct.getQuestionVersionId()).isEqualTo(version.getId());
        assertThat(correct.getVersionNumber()).isEqualTo(1);
        assertThat(wrong.isCorrect()).isFalse();
        assertThat(wrong.getCorrectAnswer()).isEqualTo("b");
    }

    @Test
    void multipleChoiceWithoutCorrectOptionIsAControlledInternalError() {
        Question question = givenQuestion("multiple_choice");
        QuestionVersion version = givenVersion(question, "{\"type\":\"exact_text\",\"value\":\"b\"}");
        when(questionOptionRepository.findByQuestionVersionId(version.getId()))
                .thenReturn(List.of(
                        new QuestionOption(UUID.randomUUID(), version.getId(), "a", "$4$", false, null)));

        assertApiError(500, "INTERNAL_ERROR",
                () -> service.attempt(skillId, question.getId(), "b", version.getId()));
    }

    @Test
    void trueFalseAcceptsBooleanJsonAndPlainTextIgnoringCase() {
        Question question = givenQuestion("true_false");
        QuestionVersion version = givenVersion(question, "{\"type\":\"exact_boolean\",\"value\":true}");

        assertThat(service.attempt(skillId, question.getId(), "true", version.getId()).isCorrect())
                .isTrue();
        assertThat(service.attempt(skillId, question.getId(), "TRUE", version.getId()).isCorrect())
                .isTrue();
        assertThat(service.attempt(skillId, question.getId(), "false", version.getId()).isCorrect())
                .isFalse();

        Question plain = givenQuestion("true_false");
        QuestionVersion plainVersion = givenVersion(plain, "true");
        assertThat(service.attempt(skillId, plain.getId(), "true", plainVersion.getId()).isCorrect())
                .isTrue();
    }

    @Test
    void invalidAnswerKeyIsAnInternalErrorNeverASilentWrongAnswer() {
        Question question = givenQuestion("true_false");
        QuestionVersion version = givenVersion(question, "{invalido");

        assertApiError(500, "INTERNAL_ERROR",
                () -> service.attempt(skillId, question.getId(), "true", version.getId()));
    }

    @ParameterizedTest(name = "{0} equivale a {1} => {2}")
    @CsvSource({
            "8, 8, true",
            "' 8 ', 8, true",
            "'8,0', 8, true",
            "'0,5', 1/2, true",
            "2/4, 1/2, true",
            "0.5, 1/2, true",
            "1/3, 0.333333333, true",
            "9, 8, false",
            "'0,33', 1/3, false",
            "abc, 8, false"
    })
    void numericCorrectionAcceptsEquivalentRepresentations(
            String answer, String expected, boolean correct) {
        Question question = givenQuestion("numeric");
        QuestionVersion version = givenVersion(question, numericAnswer(expected));

        QuestionAttemptResponse response = service.attempt(
                skillId, question.getId(), answer, version.getId());

        assertThat(response.isCorrect()).isEqualTo(correct);
        assertThat(response.getCorrectAnswer()).isEqualTo(expected);
    }

    @ParameterizedTest(name = "{0} não é aceito como {1}")
    @CsvSource({
            "8d, 8",
            "8f, 8",
            "0x1p3, 8",
            "1/2/3, 1/2",
            "'1.000', 1",
            "9007199254740993, 9007199254740992",
            "NaN, 8",
            "Infinity, 8",
            "1/0, 0",
            "'8abc', 8"
    })
    void numericCorrectionRejectsMalformedOrAmbiguousAnswers(String answer, String expected) {
        Question question = givenQuestion("numeric");
        QuestionVersion version = givenVersion(question, numericAnswer(expected));

        QuestionAttemptResponse response = service.attempt(
                skillId, question.getId(), answer, version.getId());

        assertThat(response.isCorrect()).isFalse();
    }

    @ParameterizedTest(name = "{0} equivale a {1}")
    @CsvSource({
            "'1.000', 1000",
            "'1.000.000', 1000000",
            "'-1.000', -1000",
            "'2 / 4', 1/2",
            "'+8', 8",
            "'-2,5', -2.5",
            "9007199254740993, 9007199254740993",
            "'0.333333333', 1/3"
    })
    void numericCorrectionKeepsValidRepresentations(String answer, String expected) {
        Question question = givenQuestion("numeric");
        QuestionVersion version = givenVersion(question, numericAnswer(expected));

        QuestionAttemptResponse response = service.attempt(
                skillId, question.getId(), answer, version.getId());

        assertThat(response.isCorrect()).isTrue();
    }

    @Test
    void answerCorrectionUsesTheInformedVersionNotTheCurrentOne() {
        Question question = givenQuestion("numeric");
        UUID questionId = question.getId();
        QuestionVersion current = version(
                questionId, 1, true, "Enunciado V1", numericAnswer("7"), "Explicação V1");
        QuestionVersion newerButNotCurrent = version(
                questionId, 2, false, "Enunciado V2", numericAnswer("8"), "Explicação V2");
        when(questionVersionRepository.findById(current.getId())).thenReturn(Optional.of(current));
        when(questionVersionRepository.findById(newerButNotCurrent.getId()))
                .thenReturn(Optional.of(newerButNotCurrent));

        QuestionAttemptResponse oldVersion = service.attempt(
                skillId, questionId, "7", current.getId());
        QuestionAttemptResponse newVersion = service.attempt(
                skillId, questionId, "8", newerButNotCurrent.getId());

        assertThat(oldVersion.isCorrect()).isTrue();
        assertThat(oldVersion.getExplanation()).isEqualTo("Explicação V1");
        assertThat(newVersion.isCorrect()).isTrue();
        assertThat(newVersion.getExplanation()).isEqualTo("Explicação V2");
        assertThat(newVersion.getVersionNumber()).isEqualTo(2);
    }

    @Test
    void attemptRequiresQuestionVersion() {
        Question question = givenQuestion("numeric");

        assertApiError(400, "QUESTION_VERSION_REQUIRED",
                () -> service.attempt(skillId, question.getId(), "8", null));
    }

    @Test
    void attemptRejectsVersionFromAnotherQuestionOrInexistentVersion() {
        Question question = givenQuestion("numeric");
        givenVersion(question, numericAnswer("8"));
        Question other = givenQuestion("numeric");
        QuestionVersion otherVersion = givenVersion(other, numericAnswer("9"));

        assertApiError(400, "QUESTION_VERSION_MISMATCH",
                () -> service.attempt(skillId, question.getId(), "8", otherVersion.getId()));
        assertApiError(400, "QUESTION_VERSION_MISMATCH",
                () -> service.attempt(skillId, question.getId(), "8", UUID.randomUUID()));
    }

    @Test
    void attemptRejectsQuestionNotLinkedToTheSkill() {
        Question question = givenQuestion("numeric");
        QuestionVersion version = givenVersion(question, numericAnswer("8"));
        UUID otherSkill = UUID.randomUUID();
        when(questionSkillRepository.existsByQuestionIdAndSkillId(question.getId(), otherSkill))
                .thenReturn(false);

        assertApiError(404, "QUESTION_NOT_FOUND",
                () -> service.attempt(otherSkill, question.getId(), "8", version.getId()));
    }

    @Test
    void attemptRejectsInvalidAnswers() {
        Question question = givenQuestion("numeric");
        QuestionVersion version = givenVersion(question, numericAnswer("8"));

        assertApiError(400, "INVALID_ANSWER",
                () -> service.attempt(skillId, question.getId(), "   ", version.getId()));
        assertApiError(400, "INVALID_ANSWER",
                () -> service.attempt(skillId, question.getId(), "a".repeat(201), version.getId()));
        assertApiError(400, "INVALID_ANSWER",
                () -> service.attempt(skillId, question.getId(), null, version.getId()));
    }

    @Test
    void practiceSessionSamplesAndDoesNotExposeTheAnswerKey() {
        when(skillRepository.existsById(skillId)).thenReturn(true);
        Question question = givenQuestion("multiple_choice");
        QuestionVersion version = givenVersion(question, "{\"type\":\"exact_text\",\"value\":\"b\"}");
        when(questionRepository.countBySkill(skillId)).thenReturn(1L);
        when(questionRepository.findRandomSample(skillId, 10)).thenReturn(List.of(question));
        when(questionVersionRepository.findByQuestionIdInAndIsCurrentTrue(List.of(question.getId())))
                .thenReturn(List.of(version));
        when(questionOptionRepository.findByQuestionVersionIdIn(List.of(version.getId())))
                .thenReturn(List.of(
                        new QuestionOption(UUID.randomUUID(), version.getId(), "a", "$4$", false, null),
                        new QuestionOption(UUID.randomUUID(), version.getId(), "b", "$5$", true, null)));

        PracticeSessionDTO session = service.practiceSession(skillId, null, null);

        assertThat(session.getSkillId()).isEqualTo(skillId);
        assertThat(session.getLimit()).isEqualTo(10);
        assertThat(session.getAvailableCount()).isEqualTo(1);
        assertThat(session.getItems()).hasSize(1);
        QuestionDTO item = session.getItems().get(0);
        assertThat(item.getQuestionVersionId()).isEqualTo(version.getId());
        assertThat(item.getVersionNumber()).isEqualTo(1);
        assertThat(item.getOptions()).hasSize(2);
        assertThat(item.getOptions()).allSatisfy(option -> {
            assertThat(option.getOptionId()).isNotBlank();
            assertThat(option.getText()).isNotBlank();
        });
    }

    @Test
    void practiceSessionAcceptsEmptySkillWith200Shape() {
        when(skillRepository.existsById(skillId)).thenReturn(true);
        when(questionRepository.countBySkill(skillId)).thenReturn(0L);
        when(questionRepository.findRandomSample(skillId, 10)).thenReturn(List.of());

        PracticeSessionDTO session = service.practiceSession(skillId, null, "10");

        assertThat(session.getItems()).isEmpty();
        assertThat(session.getAvailableCount()).isZero();
    }

    @Test
    void practiceSessionValidatesLimitAndDifficulty() {
        assertApiError(400, "INVALID_LIMIT",
                () -> service.practiceSession(skillId, null, "0"));
        assertApiError(400, "INVALID_LIMIT",
                () -> service.practiceSession(skillId, null, "51"));
        assertApiError(400, "INVALID_LIMIT",
                () -> service.practiceSession(skillId, null, "abc"));
        assertApiError(400, "UNKNOWN_DIFFICULTY",
                () -> service.practiceSession(skillId, "expert", null));
    }

    @Test
    void practiceSessionRejectsUnknownSkill() {
        when(skillRepository.existsById(skillId)).thenReturn(false);

        assertApiError(404, "SKILL_NOT_FOUND",
                () -> service.practiceSession(skillId, null, null));
    }

    @Test
    void practiceSessionFiltersByNormalizedDifficulty() {
        when(skillRepository.existsById(skillId)).thenReturn(true);
        when(questionRepository.countBySkillAndDifficulty(skillId, "medium")).thenReturn(0L);
        when(questionRepository.findRandomSampleByDifficulty(skillId, "medium", 5))
                .thenReturn(List.of());

        PracticeSessionDTO session = service.practiceSession(skillId, " MEDIUM ", "5");

        assertThat(session.getLimit()).isEqualTo(5);
        assertThat(session.getItems()).isEmpty();
    }

    private Question givenQuestion(String type) {
        UUID questionId = UUID.randomUUID();
        Question question = new Question(
                questionId, skillId, type, "easy", "question-" + questionId);
        when(questionRepository.findById(questionId)).thenReturn(Optional.of(question));
        when(questionSkillRepository.existsByQuestionIdAndSkillId(questionId, skillId))
                .thenReturn(true);
        return question;
    }

    private QuestionVersion givenVersion(Question question, String answerJson) {
        QuestionVersion version = version(
                question.getId(), 1, true, "Enunciado", answerJson, "Explicação da versão");
        when(questionVersionRepository.findById(version.getId())).thenReturn(Optional.of(version));
        return version;
    }

    private QuestionVersion version(UUID questionId, int number, boolean current,
                                    String statement, String answerJson, String explanation) {
        return new QuestionVersion(
                UUID.randomUUID(), questionId, number, statement, answerJson, explanation,
                OffsetDateTime.now(), current);
    }

    private String numericAnswer(String value) {
        return "{\"type\":\"exact_value\",\"value\":\"" + value + "\"}";
    }

    private void assertApiError(int status, String code, Runnable call) {
        assertThatThrownBy(call::run)
                .isInstanceOfSatisfying(ApiException.class, error -> {
                    assertThat(error.getStatus().value()).isEqualTo(status);
                    assertThat(error.getCode()).isEqualTo(code);
                });
    }
}
