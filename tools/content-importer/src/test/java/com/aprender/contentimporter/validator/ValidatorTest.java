package com.aprender.contentimporter.validator;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.aprender.contentimporter.model.ContentPack;
import com.aprender.contentimporter.model.OptionDef;
import com.aprender.contentimporter.model.QuestionDef;
import com.aprender.contentimporter.model.SkillDef;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.junit.jupiter.api.Test;

/**
 * Protege o validador do importador (TST-02): IDs, prerequisitos, ciclos e
 * coerencia entre tipo de questao e gabarito.
 */
class ValidatorTest {

    private final Validator validator = new Validator();
    private final Set<String> knownSkills = Set.of("skill-a", "skill-b");

    @Test
    void acceptsAValidPackWithPrerequisites() {
        ContentPack pack = pack(skill("skill-a", 101), skill("skill-b", 102, "skill-a"));

        Validator.ValidationResult result = validator.validate(pack);

        assertTrue(result.valid());
        assertTrue(result.errors().isEmpty());
    }

    @Test
    void rejectsAPackWithoutSkills() {
        ContentPack pack = pack();

        Validator.ValidationResult result = validator.validate(pack);

        assertFalse(result.valid());
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("Nenhuma habilidade")));
    }

    @Test
    void rejectsDuplicateSkillIds() {
        ContentPack pack = pack(skill("skill-a", 101), skill("skill-a", 102));

        Validator.ValidationResult result = validator.validate(pack);

        assertFalse(result.valid());
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("ID de skill duplicado")));
    }

    @Test
    void rejectsPrerequisiteThatDoesNotExist() {
        ContentPack pack = pack(skill("skill-a", 101, "skill-inexistente"));

        Validator.ValidationResult result = validator.validate(pack);

        assertFalse(result.valid());
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("prerequisito inexistente")));
    }

    @Test
    void rejectsCycleInPrerequisiteGraph() {
        ContentPack pack = pack(
                skill("skill-a", 101, "skill-b"),
                skill("skill-b", 102, "skill-a"));

        Validator.ValidationResult result = validator.validate(pack);

        assertFalse(result.valid());
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("contem ciclos")));
    }

    @Test
    void acceptsValidQuestionsOfEachSupportedType() {
        List<String> errors = new ArrayList<>();

        validator.validateQuestion(multipleChoiceQuestion(), knownSkills, errors);
        validator.validateQuestion(trueFalseQuestion(Boolean.TRUE), knownSkills, errors);
        validator.validateQuestion(numericQuestion(), knownSkills, errors);

        assertEquals(List.of(), errors);
    }

    @Test
    void rejectsQuestionWithoutId() {
        QuestionDef question = multipleChoiceQuestion();
        question.setId(null);

        List<String> errors = validate(question);

        assertEquals(List.of("Questao sem ID"), errors);
    }

    @Test
    void rejectsQuestionLinkedToUnknownSkill() {
        QuestionDef question = multipleChoiceQuestion();
        question.setSkills(List.of("skill-inexistente"));

        List<String> errors = validate(question);

        assertTrue(errors.stream()
                .anyMatch(error -> error.contains("referencia skill inexistente")));
    }

    @Test
    void rejectsMultipleChoiceWithoutOptionsOrWithUnknownAnswer() {
        QuestionDef withoutOptions = multipleChoiceQuestion();
        withoutOptions.setOptions(null);
        assertTrue(validate(withoutOptions).stream()
                .anyMatch(error -> error.contains("sem alternativas")));

        QuestionDef unknownAnswer = multipleChoiceQuestion();
        unknownAnswer.setAnswer("z");
        assertTrue(validate(unknownAnswer).stream()
                .anyMatch(error -> error.contains("nao corresponde a nenhuma alternativa")));

        QuestionDef withoutAnswer = multipleChoiceQuestion();
        withoutAnswer.setAnswer(null);
        assertTrue(validate(withoutAnswer).stream()
                .anyMatch(error -> error.contains("sem gabarito")));
    }

    @Test
    void rejectsTrueFalseWithNonBooleanAnswer() {
        QuestionDef question = trueFalseQuestion("talvez");

        List<String> errors = validate(question);

        assertTrue(errors.stream()
                .anyMatch(error -> error.contains("gabarito nao e booleano")));
    }

    @Test
    void rejectsNumericWithoutStructuredAnswer() {
        QuestionDef question = numericQuestion();
        question.setAnswer(42);

        List<String> errors = validate(question);

        assertTrue(errors.stream()
                .anyMatch(error -> error.contains("gabarito deve ser objeto")));
    }

    @Test
    void rejectsQuestionWithoutStatementOrExplanation() {
        QuestionDef question = multipleChoiceQuestion();
        question.setStatement("   ");
        question.setExplanation(null);

        List<String> errors = validate(question);

        assertTrue(errors.stream().anyMatch(error -> error.contains("sem enunciado")));
        assertTrue(errors.stream().anyMatch(error -> error.contains("sem explicacao")));
    }

    @Test
    void rejectsUnknownQuestionType() {
        QuestionDef question = multipleChoiceQuestion();
        question.setType("essay");

        List<String> errors = validate(question);

        assertTrue(errors.stream()
                .anyMatch(error -> error.contains("tipo desconhecido")));
    }

    private List<String> validate(QuestionDef question) {
        List<String> errors = new ArrayList<>();
        validator.validateQuestion(question, knownSkills, errors);
        return errors;
    }

    private ContentPack pack(SkillDef... skills) {
        ContentPack pack = new ContentPack();
        pack.setTitle("Fundamentos");
        pack.setSkills(new ArrayList<>(Arrays.asList(skills)));
        return pack;
    }

    private SkillDef skill(String id, int orderIndex, String... prerequisites) {
        SkillDef skill = new SkillDef();
        skill.setId(id);
        skill.setName("Habilidade " + id);
        skill.setOrderIndex(orderIndex);
        skill.setPrerequisites(List.of(prerequisites));
        return skill;
    }

    private QuestionDef multipleChoiceQuestion() {
        QuestionDef question = baseQuestion("multiple_choice", "b");

        OptionDef wrong = new OptionDef();
        wrong.setId("a");
        wrong.setText("$4$");

        OptionDef right = new OptionDef();
        right.setId("b");
        right.setText("$5$");

        question.setOptions(List.of(wrong, right));
        return question;
    }

    private QuestionDef trueFalseQuestion(Object answer) {
        return baseQuestion("true_false", answer);
    }

    private QuestionDef numericQuestion() {
        return baseQuestion("numeric", Map.of("type", "exact_integer", "value", 8));
    }

    private QuestionDef baseQuestion(String type, Object answer) {
        QuestionDef question = new QuestionDef();
        question.setId("q-001");
        question.setType(type);
        question.setDifficulty("easy");
        question.setSkills(List.of("skill-a"));
        question.setStatement("Enunciado");
        question.setAnswer(answer);
        question.setExplanation("Explicacao");
        return question;
    }
}
