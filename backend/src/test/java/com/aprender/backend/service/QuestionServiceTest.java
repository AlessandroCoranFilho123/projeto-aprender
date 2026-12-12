package com.aprender.backend.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import com.aprender.backend.domain.Question;
import com.aprender.backend.domain.QuestionOption;
import com.aprender.backend.domain.QuestionVersion;
import com.aprender.backend.dto.QuestionAttemptResponse;
import com.aprender.backend.dto.QuestionDTO;
import com.aprender.backend.repository.QuestionOptionRepository;
import com.aprender.backend.repository.QuestionRepository;
import com.aprender.backend.repository.QuestionVersionRepository;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

/**
 * Protege as regras centrais de correção e versionamento (TST-03).
 *
 * <p>Os testes são unitários para isolar a regra do banco: a cobertura de
 * persistência real fica com os testes de integração e com o PostgreSQL
 * embutido.</p>
 */
class QuestionServiceTest {

    private QuestionRepository questionRepository;
    private QuestionVersionRepository questionVersionRepository;
    private QuestionOptionRepository questionOptionRepository;
    private QuestionService service;

    private final UUID skillId = UUID.randomUUID();

    @BeforeEach
    void setUp() {
        questionRepository = mock(QuestionRepository.class);
        questionVersionRepository = mock(QuestionVersionRepository.class);
        questionOptionRepository = mock(QuestionOptionRepository.class);
        service = new QuestionService(
                questionRepository, questionVersionRepository, questionOptionRepository);
    }

    @Test
    void multipleChoiceAcceptsOnlyTheCorrectOption() {
        Question question = givenQuestion("multiple_choice");
        QuestionVersion version = givenCurrentVersion(question, "{\"type\":\"exact_text\",\"value\":\"b\"}");
        when(questionOptionRepository.findByQuestionVersionIdAndIsCorrectTrue(version.getId()))
                .thenReturn(new QuestionOption(
                        UUID.randomUUID(), version.getId(), "b", "$5$", true, null));

        QuestionAttemptResponse correct = service.attempt(skillId, question.getId(), "b");
        QuestionAttemptResponse wrong = service.attempt(skillId, question.getId(), "a");

        assertThat(correct.isCorrect()).isTrue();
        assertThat(correct.getCorrectAnswer()).isEqualTo("b");
        assertThat(correct.getExplanation()).isEqualTo("Explicação da versão corrente");
        assertThat(wrong.isCorrect()).isFalse();
        assertThat(wrong.getCorrectAnswer()).isEqualTo("b");
    }

    @Test
    void multipleChoiceWithoutCorrectOptionNeverMarksAnAnswerAsCorrect() {
        Question question = givenQuestion("multiple_choice");
        QuestionVersion version = givenCurrentVersion(question, "{\"type\":\"exact_text\",\"value\":\"b\"}");
        when(questionOptionRepository.findByQuestionVersionIdAndIsCorrectTrue(version.getId()))
                .thenReturn(null);

        QuestionAttemptResponse response = service.attempt(skillId, question.getId(), "b");

        assertThat(response.isCorrect()).isFalse();
        assertThat(response.getCorrectAnswer()).isNull();
    }

    @Test
    void trueFalseAcceptsBooleanJsonAndPlainTextIgnoringCase() {
        Question question = givenQuestion("true_false");
        givenCurrentVersion(question, "{\"type\":\"exact_boolean\",\"value\":true}");

        assertThat(service.attempt(skillId, question.getId(), "true").isCorrect()).isTrue();
        assertThat(service.attempt(skillId, question.getId(), "TRUE").isCorrect()).isTrue();
        assertThat(service.attempt(skillId, question.getId(), "false").isCorrect()).isFalse();

        Question plain = givenQuestion("true_false");
        givenCurrentVersion(plain, "true");
        assertThat(service.attempt(skillId, plain.getId(), "true").isCorrect()).isTrue();
    }

    @Test
    void trueFalseWithInvalidJsonIsIncorrectAndHasNoAnswerKey() {
        Question question = givenQuestion("true_false");
        givenCurrentVersion(question, "{invalido");

        QuestionAttemptResponse response = service.attempt(skillId, question.getId(), "true");

        assertThat(response.isCorrect()).isFalse();
        assertThat(response.getCorrectAnswer()).isNull();
        assertThat(response.getExplanation()).isEqualTo("Explicação da versão corrente");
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
    void numericCorrectionAcceptsEquivalentRepresentations(String answer, String expected, boolean correct) {
        Question question = givenQuestion("numeric");
        givenCurrentVersion(question, numericAnswer(expected));

        QuestionAttemptResponse response = service.attempt(skillId, question.getId(), answer);

        assertThat(response.isCorrect()).isEqualTo(correct);
        assertThat(response.getCorrectAnswer()).isEqualTo(expected);
    }

    @Test
    void numericCorrectionRejectsEmptyAndNullAnswers() {
        Question question = givenQuestion("numeric");
        givenCurrentVersion(question, numericAnswer("8"));

        assertThat(service.attempt(skillId, question.getId(), "").isCorrect()).isFalse();
        assertThat(service.attempt(skillId, question.getId(), null).isCorrect()).isFalse();
    }

    @Test
    void displayedVersionAndCorrectionUseTheVersionMarkedAsCurrent() {
        Question question = givenQuestion("numeric");
        UUID questionId = question.getId();
        QuestionVersion current = version(questionId, 1, true, "Enunciado V1", numericAnswer("7"), "Explicação V1");
        QuestionVersion newerButNotCurrent =
                version(questionId, 2, false, "Enunciado V2", numericAnswer("8"), "Explicação V2");
        when(questionVersionRepository.findByQuestionIdAndIsCurrentTrue(questionId)).thenReturn(current);
        when(questionRepository.findByPrimarySkillId(skillId)).thenReturn(List.of(question));
        when(questionOptionRepository.findByQuestionVersionId(current.getId())).thenReturn(List.of());

        List<QuestionDTO> questions = service.listQuestionsBySkill(skillId, null);
        QuestionAttemptResponse correct = service.attempt(skillId, questionId, "7");
        QuestionAttemptResponse wrong = service.attempt(skillId, questionId, "8");

        assertThat(questions).hasSize(1);
        assertThat(questions.get(0).getStatement()).isEqualTo(current.getStatementMd());
        assertThat(questions.get(0).getStatement()).isNotEqualTo(newerButNotCurrent.getStatementMd());
        assertThat(correct.isCorrect()).isTrue();
        assertThat(correct.getExplanation()).isEqualTo("Explicação V1");
        assertThat(wrong.isCorrect()).isFalse();
        assertThat(wrong.getExplanation()).isEqualTo("Explicação V1");
    }

    @Test
    void listQuestionsRejectsUnsupportedDifficulty() {
        assertThatThrownBy(() -> service.listQuestionsBySkill(skillId, "expert"))
                .isInstanceOfSatisfying(ResponseStatusException.class, error ->
                        assertThat(error.getStatusCode()).isEqualTo(HttpStatus.BAD_REQUEST));
    }

    @Test
    void listQuestionsNormalizesDifficultyBeforeQuerying() {
        when(questionRepository.findByPrimarySkillIdAndDifficulty(skillId, "easy")).thenReturn(List.of());

        assertThat(service.listQuestionsBySkill(skillId, " EASY ")).isEmpty();
    }

    @Test
    void attemptRejectsQuestionThatBelongsToAnotherSkill() {
        Question question = givenQuestion("numeric");
        UUID otherSkill = UUID.randomUUID();

        assertThatThrownBy(() -> service.attempt(otherSkill, question.getId(), "8"))
                .isInstanceOfSatisfying(ResponseStatusException.class, error ->
                        assertThat(error.getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND));
    }

    @Test
    void attemptRejectsQuestionWithoutCurrentVersion() {
        Question question = givenQuestion("numeric");
        when(questionVersionRepository.findByQuestionIdAndIsCurrentTrue(question.getId()))
                .thenReturn(null);

        assertThatThrownBy(() -> service.attempt(skillId, question.getId(), "8"))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Nenhuma versão corrente");
    }

    @Test
    void attemptRejectsUnsupportedQuestionType() {
        Question question = givenQuestion("essay");
        givenCurrentVersion(question, numericAnswer("8"));

        assertThatThrownBy(() -> service.attempt(skillId, question.getId(), "8"))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Tipo de questão não suportado");
    }

    private Question givenQuestion(String type) {
        UUID questionId = UUID.randomUUID();
        Question question = new Question(
                questionId, skillId, type, "easy", "question-" + questionId);
        when(questionRepository.findById(questionId)).thenReturn(Optional.of(question));
        return question;
    }

    private QuestionVersion givenCurrentVersion(Question question, String answerJson) {
        QuestionVersion version = version(
                question.getId(), 1, true, "Enunciado", answerJson, "Explicação da versão corrente");
        when(questionVersionRepository.findByQuestionIdAndIsCurrentTrue(question.getId()))
                .thenReturn(version);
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
}
