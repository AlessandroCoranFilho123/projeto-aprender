package com.aprender.contentimporter.validator;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.aprender.contentimporter.model.CatalogSnapshot;
import com.aprender.contentimporter.model.ContentPack;
import com.aprender.contentimporter.model.LessonDef;
import com.aprender.contentimporter.model.OptionDef;
import com.aprender.contentimporter.model.QuestionDef;
import com.aprender.contentimporter.model.ResourceDef;
import com.aprender.contentimporter.model.SkillDef;
import com.aprender.contentimporter.model.SubjectSnapshot;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;

/**
 * Protege a validação global do importador (TST-02): IDs, prerequisitos,
 * ciclos, lições únicas e coerência entre tipo de questão e gabarito.
 */
class ValidatorTest {

    private final Validator validator = new Validator();

    @Test
    void acceptsAValidCatalogWithPrerequisites() {
        SubjectSnapshot subject = subject(pack(skill("skill-a", 101), skill("skill-b", 102, "skill-a")),
                lesson("skill-a", "Lição A"));

        Validator.ValidationResult result = validator.validate(catalog(subject));

        assertTrue(result.valid(), () -> result.errors().toString());
        assertTrue(result.errors().isEmpty());
    }

    @Test
    void rejectsACatalogWithoutSkills() {
        SubjectSnapshot subject = subject(pack(), List.of(), List.of());

        Validator.ValidationResult result = validator.validate(catalog(subject));

        assertFalse(result.valid());
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("subject sem skills")));
    }

    @Test
    void rejectsACatalogWithoutSubjects() {
        Validator.ValidationResult result = validator.validate(
                new CatalogSnapshot(List.of(), List.of()));

        assertFalse(result.valid());
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("Nenhum skills.yml")));
    }

    @Test
    void rejectsDuplicateSkillIds() {
        SubjectSnapshot subject = subject(pack(skill("skill-a", 101), skill("skill-a", 102)),
                List.of(), List.of());

        Validator.ValidationResult result = validator.validate(catalog(subject));

        assertFalse(result.valid());
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("codigo de skill duplicado")));
    }

    @Test
    void rejectsPrerequisiteThatDoesNotExist() {
        SubjectSnapshot subject = subject(pack(skill("skill-a", 101, "skill-inexistente")),
                List.of(), List.of());

        Validator.ValidationResult result = validator.validate(catalog(subject));

        assertFalse(result.valid());
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("prerequisito inexistente")));
    }

    @Test
    void rejectsCycleInPrerequisiteGraph() {
        SubjectSnapshot subject = subject(pack(
                skill("skill-a", 101, "skill-b"),
                skill("skill-b", 102, "skill-a")), List.of(), List.of());

        Validator.ValidationResult result = validator.validate(catalog(subject));

        assertFalse(result.valid());
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("contem ciclo")));
    }

    @Test
    void acceptsValidQuestionsOfEachSupportedType() {
        SubjectSnapshot subject = subject(
                pack(skill("skill-a", 101), skill("skill-b", 102)),
                List.of(lesson("skill-a", "Lição A")),
                List.of(multipleChoiceQuestion(), trueFalseQuestion(Boolean.TRUE), numericQuestion()));

        Validator.ValidationResult result = validator.validate(catalog(subject));

        assertTrue(result.valid(), () -> result.errors().toString());
    }

    @Test
    void rejectsQuestionWithoutId() {
        QuestionDef question = multipleChoiceQuestion();
        question.setId(null);

        List<String> errors = validate(question);

        assertTrue(errors.stream().anyMatch(error -> error.contains("questao sem id")));
    }

    @Test
    void rejectsDuplicateQuestionIds() {
        QuestionDef question = multipleChoiceQuestion();
        QuestionDef duplicate = multipleChoiceQuestion();

        Validator.ValidationResult result = validator.validate(catalog(
                subject(pack(skill("skill-a", 101)), question, duplicate)));

        assertFalse(result.valid());
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("id de questao duplicado")));
    }

    @Test
    void rejectsQuestionLinkedToUnknownSkill() {
        QuestionDef question = multipleChoiceQuestion();
        question.setSkills(List.of("skill-inexistente"));
        question.setPrimarySkill("skill-inexistente");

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
                .anyMatch(error -> error.contains("gabarito true_false deve ser booleano")));
    }

    @Test
    void rejectsNumericWithoutStructuredAnswer() {
        QuestionDef question = numericQuestion();
        question.setAnswer(42);

        List<String> errors = validate(question);

        assertTrue(errors.stream()
                .anyMatch(error -> error.contains("gabarito numeric deve ser objeto")));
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

    @Test
    void rejectsMultipleSkillsWithoutExplicitPrimarySkill() {
        QuestionDef question = multipleChoiceQuestion();
        question.setSkills(List.of("skill-a", "skill-b"));
        question.setPrimarySkill(null);

        List<String> errors = validate(question);

        assertTrue(errors.stream()
                .anyMatch(error -> error.contains("primary_skill obrigatoria")));
    }

    @Test
    void rejectsPrimarySkillOutsideSkillList() {
        QuestionDef question = multipleChoiceQuestion();
        question.setSkills(List.of("skill-a", "skill-b"));
        question.setPrimarySkill("skill-c");

        List<String> errors = validate(question);

        assertTrue(errors.stream()
                .anyMatch(error -> error.contains("primary_skill fora da lista")));
    }

    @Test
    void acceptsExplicitPrimarySkillAmongMultipleSkills() {
        QuestionDef question = multipleChoiceQuestion();
        question.setSkills(List.of("skill-a", "skill-b"));
        question.setPrimarySkill("skill-b");

        List<String> errors = validate(question);

        assertEquals(List.of(), errors);
    }

    @Test
    void rejectsMoreThanOneLessonForTheSameSkill() {
        SubjectSnapshot subject = subject(pack(skill("skill-a", 101)),
                lesson("skill-a", "Primeira"), lesson("skill-a", "Segunda"));

        Validator.ValidationResult result = validator.validate(catalog(subject));

        assertFalse(result.valid());
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("mais de uma licao")));
    }

    @Test
    void rejectsLessonWithoutSkillOrWithUnknownSkill() {
        LessonDef withoutSkill = new LessonDef("Sem skill", null, "Conteúdo", 1, "licao.md");
        LessonDef unknownSkill = new LessonDef("Skill errada", "skill-x", "Conteúdo", 2, "licao2.md");

        Validator.ValidationResult result = validator.validate(catalog(
                subject(pack(skill("skill-a", 101)), withoutSkill, unknownSkill)));

        assertFalse(result.valid());
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("front matter 'skill:' obrigatorio")));
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("referencia skill inexistente: skill-x")));
    }

    @Test
    void rejectsSubjectWithoutExternalResources() {
        ContentPack pack = pack(skill("skill-a", 101));
        pack.setResources(List.of());

        Validator.ValidationResult result = validator.validate(
                catalog(subject(pack, List.of(), List.of())));

        assertFalse(result.valid());
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("sem recursos externos")));
    }

    @Test
    void rejectsMalformedOrDuplicateResources() {
        ContentPack pack = pack(skill("skill-a", 101));
        pack.setResources(List.of(
                resource(null, "https://exemplo.com/leitura", "article"),
                resource("Curso", "ftp://exemplo.com/arquivo", "article"),
                resource("Podcast", "https://exemplo.com/podcast", "podcast"),
                resource("Vídeo fora do YouTube", "https://vimeo.com/123", "video"),
                resource("Duplicado", "https://exemplo.com/leitura", "article")));

        Validator.ValidationResult result = validator.validate(
                catalog(subject(pack, List.of(), List.of())));

        assertFalse(result.valid());
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("recurso sem titulo")));
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("http ou https")));
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("tipo de recurso desconhecido")));
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("video deve ser uma url do YouTube")));
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("url duplicada")));
    }

    @Test
    void rejectsResourcesLongerThanDatabaseColumns() {
        ContentPack pack = pack(skill("skill-a", 101));
        pack.setResources(List.of(
                resource("a".repeat(201), "https://exemplo.com/leitura", "article"),
                resource("Curso", "https://exemplo.com/" + "a".repeat(500), "article")));

        Validator.ValidationResult result = validator.validate(
                catalog(subject(pack, List.of(), List.of())));

        assertFalse(result.valid());
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("titulo do recurso excede")));
        assertTrue(result.errors().stream()
                .anyMatch(error -> error.contains("url do recurso excede")));
    }

    @Test
    void warnsWhenSkillDoesNotReachThePerSkillQuestionTarget() {
        SkillDef skillA = skill("skill-a", 101);
        SubjectSnapshot subject = subject(pack(skillA, skill("skill-b", 102)),
                List.of(), List.of(multipleChoiceQuestion()));

        Validator.ValidationResult result = validator.validate(catalog(subject));

        assertTrue(result.valid(), () -> result.errors().toString());
        assertTrue(result.warnings().stream()
                        .anyMatch(w -> w.contains("skill-a") || w.contains("skills fora") || w.contains("Skills fora")),
                () -> result.warnings().toString());
        assertFalse(result.warnings().isEmpty());
    }

    @Test
    void noWarningWhenEverySkillHasExactlyTenQuestions() {
        List<QuestionDef> questions = new ArrayList<>();
        for (int i = 1; i <= 10; i++) {
            QuestionDef q = numericQuestion();
            q.setId("q-num-" + i);
            questions.add(q);
        }
        SubjectSnapshot subject = subject(
                pack(skill("skill-a", 101)),
                List.of(),
                questions);

        Validator.ValidationResult result = validator.validate(catalog(subject));

        assertTrue(result.valid(), () -> result.errors().toString());
        assertTrue(result.warnings().isEmpty(), () -> result.warnings().toString());
    }

    private List<String> validate(QuestionDef question) {
        SubjectSnapshot subject = subject(pack(skill("skill-a", 101), skill("skill-b", 102)),
                question);
        return validator.validate(catalog(subject)).errors();
    }

    private CatalogSnapshot catalog(SubjectSnapshot... subjects) {
        return new CatalogSnapshot(new ArrayList<>(Arrays.asList(subjects)), List.of());
    }

    private SubjectSnapshot subject(ContentPack pack, QuestionDef... questions) {
        return subject(pack, List.of(), List.of(questions));
    }

    private SubjectSnapshot subject(ContentPack pack, LessonDef... lessons) {
        return subject(pack, List.of(lessons), List.of());
    }

    private SubjectSnapshot subject(ContentPack pack, List<LessonDef> lessons,
                                    List<QuestionDef> questions) {
        return new SubjectSnapshot(
                Path.of("content", "mathematics", "fundamentos"),
                "mathematics",
                "fundamentos",
                pack,
                new ArrayList<>(lessons),
                new ArrayList<>(questions));
    }

    private ContentPack pack(SkillDef... skills) {
        ContentPack pack = new ContentPack();
        pack.setDiscipline("mathematics");
        pack.setSubject("fundamentos");
        pack.setTitle("Fundamentos");
        pack.setOrderIndex(1);
        pack.setResources(List.of(
                resource("Toda Matéria — Fundamentos",
                        "https://www.todamateria.com.br/matematica/", "article")));
        pack.setSkills(new ArrayList<>(Arrays.asList(skills)));
        return pack;
    }

    private ResourceDef resource(String title, String url, String kind) {
        ResourceDef resource = new ResourceDef();
        resource.setTitle(title);
        resource.setUrl(url);
        resource.setKind(kind);
        return resource;
    }

    private SkillDef skill(String id, int orderIndex, String... prerequisites) {
        SkillDef skill = new SkillDef();
        skill.setId(id);
        skill.setName("Habilidade " + id);
        skill.setOrderIndex(orderIndex);
        skill.setPrerequisites(List.of(prerequisites));
        return skill;
    }

    private LessonDef lesson(String skillCode, String title) {
        return new LessonDef(title, skillCode, "Conteúdo da lição", 1,
                "content/mathematics/fundamentos/lessons/01-licao.md");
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
        QuestionDef question = baseQuestion("true_false", answer);
        question.setId("q-002");
        return question;
    }

    private QuestionDef numericQuestion() {
        QuestionDef question = baseQuestion("numeric", Map.of("type", "exact_integer", "value", 8));
        question.setId("q-003");
        return question;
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
