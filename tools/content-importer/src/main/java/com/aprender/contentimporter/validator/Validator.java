package com.aprender.contentimporter.validator;

import com.aprender.contentimporter.model.CatalogSnapshot;
import com.aprender.contentimporter.model.OptionDef;
import com.aprender.contentimporter.model.QuestionDef;
import com.aprender.contentimporter.model.SkillDef;
import com.aprender.contentimporter.model.SubjectSnapshot;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * Validação global do catálogo inteiro, executada antes de abrir a transação
 * de escrita (ADR-0015). Todos os erros são agregados para uma correção única.
 */
public class Validator {

    static final int MAX_SUBJECTS = 100;
    static final int MAX_SKILLS = 5_000;
    static final int MAX_QUESTIONS = 50_000;

    private static final Set<String> QUESTION_TYPES =
            Set.of("multiple_choice", "true_false", "numeric");
    private static final Set<String> DIFFICULTIES = Set.of("easy", "medium", "hard");
    // Meta de questoes por skill: o catalogo inteiro deve convergir para 10
    // por habilidade. Enquanto nao converge, vira aviso (nao bloqueia o import).
    static final int QUESTION_COUNT_TARGET = 10;

    public ValidationResult validate(CatalogSnapshot catalog) {
        List<String> errors = new ArrayList<>(catalog.getParseErrors());

        List<CatalogSnapshot.SkillRef> allSkills = catalog.allSkills();
        List<CatalogSnapshot.QuestionRef> allQuestions = catalog.allQuestions();
        List<CatalogSnapshot.LessonRef> allLessons = catalog.allLessons();

        if (catalog.getSubjects().isEmpty()) {
            errors.add("Nenhum skills.yml encontrado no diretorio de conteudo");
        }
        if (catalog.getSubjects().size() > MAX_SUBJECTS) {
            errors.add("Catalogo excede o limite de " + MAX_SUBJECTS + " subjects: "
                    + catalog.getSubjects().size());
        }
        if (allSkills.size() > MAX_SKILLS) {
            errors.add("Catalogo excede o limite de " + MAX_SKILLS + " skills: " + allSkills.size());
        }
        if (allQuestions.size() > MAX_QUESTIONS) {
            errors.add("Catalogo excede o limite de " + MAX_QUESTIONS + " questoes: "
                    + allQuestions.size());
        }

        validateSubjects(catalog, errors);
        Map<String, SkillDef> skillsByCode = validateSkills(allSkills, errors);
        validatePrerequisiteGraph(allSkills, skillsByCode, errors);
        validateLessons(allLessons, skillsByCode, errors);
        validateQuestions(allQuestions, skillsByCode, errors);

        List<String> warnings = questionCountWarnings(allSkills, allQuestions);
        return new ValidationResult(errors.isEmpty(), errors, warnings);
    }

    /**
     * Avisa quais skills estao fora da meta de {@value #QUESTION_COUNT_TARGET} questoes.
     * Nao bloqueia o import: o catalogo inteiro ainda esta em construcao.
     */
    private List<String> questionCountWarnings(List<CatalogSnapshot.SkillRef> allSkills,
                                               List<CatalogSnapshot.QuestionRef> allQuestions) {
        Map<String, Long> perSkill = new HashMap<>();
        for (CatalogSnapshot.QuestionRef ref : allQuestions) {
            List<String> skills = ref.question().getSkills();
            if (skills == null) {
                continue;
            }
            for (String code : skills) {
                perSkill.merge(code, 1L, Long::sum);
            }
        }
        List<String> warnings = new ArrayList<>();
        List<String> outOfTarget = new ArrayList<>();
        long missing = 0;
        for (CatalogSnapshot.SkillRef ref : allSkills) {
            String code = ref.skill().getId();
            if (code == null) {
                continue;
            }
            long count = perSkill.getOrDefault(code, 0L);
            if (count != QUESTION_COUNT_TARGET) {
                missing++;
                if (outOfTarget.size() < 10) {
                    outOfTarget.add(code + " (" + count + ")");
                }
            }
        }
        if (missing > 0) {
            warnings.add("Skills fora da meta de " + QUESTION_COUNT_TARGET + " questoes: "
                    + missing + " de " + allSkills.size()
                    + (outOfTarget.isEmpty() ? "" : "; ex.: " + String.join(", ", outOfTarget)));
        }
        return warnings;
    }

    private void validateSubjects(CatalogSnapshot catalog, List<String> errors) {
        Set<String> keys = new HashSet<>();
        for (SubjectSnapshot subject : catalog.getSubjects()) {
            String location = subject.getDirectory().toString();
            String key = subject.getDiscipline() + "::" + subject.getSlug();
            if (!keys.add(key)) {
                errors.add(location + ": subject duplicado: " + key);
            }
            if (isBlank(subject.getPack().getTitle())) {
                errors.add(location + ": subject sem titulo");
            }
            if (!subject.getDiscipline().equals(subject.getPack().getDiscipline())) {
                errors.add(location + ": discipline do skills.yml (" + subject.getPack().getDiscipline()
                        + ") difere do diretorio (" + subject.getDiscipline() + ")");
            }
            if (!subject.getSlug().equals(subject.getPack().getSubject())) {
                errors.add(location + ": subject do skills.yml (" + subject.getPack().getSubject()
                        + ") difere do diretorio (" + subject.getSlug() + ")");
            }
            if (subject.getPack().getSkills().isEmpty()) {
                errors.add(location + ": subject sem skills");
            }
        }
    }

    private Map<String, SkillDef> validateSkills(List<CatalogSnapshot.SkillRef> allSkills,
                                                 List<String> errors) {
        Map<String, SkillDef> skillsByCode = new LinkedHashMap<>();
        for (CatalogSnapshot.SkillRef ref : allSkills) {
            SkillDef skill = ref.skill();
            String location = ref.subject().getDirectory() + " [skill " + skill.getId() + "]";
            if (isBlank(skill.getId())) {
                errors.add(location + ": skill sem id");
                continue;
            }
            if (skillsByCode.containsKey(skill.getId())) {
                errors.add(location + ": codigo de skill duplicado no catalogo global");
                continue;
            }
            skillsByCode.put(skill.getId(), skill);
            if (isBlank(skill.getName())) {
                errors.add(location + ": skill sem nome");
            }
            if (skill.getOrderIndex() < 0) {
                errors.add(location + ": order_index negativo");
            }
            if (skill.getPrerequisites() != null) {
                Set<String> seen = new HashSet<>();
                for (String prerequisite : skill.getPrerequisites()) {
                    if (!seen.add(prerequisite)) {
                        errors.add(location + ": prerequisito duplicado: " + prerequisite);
                    }
                }
            }
        }
        return skillsByCode;
    }

    private void validatePrerequisiteGraph(List<CatalogSnapshot.SkillRef> allSkills,
                                           Map<String, SkillDef> skillsByCode,
                                           List<String> errors) {
        Map<String, List<String>> graph = new HashMap<>();
        for (CatalogSnapshot.SkillRef ref : allSkills) {
            SkillDef skill = ref.skill();
            if (isBlank(skill.getId())) {
                continue;
            }
            graph.putIfAbsent(skill.getId(), new ArrayList<>());
            if (skill.getPrerequisites() == null) {
                continue;
            }
            for (String prerequisite : skill.getPrerequisites()) {
                if (!skillsByCode.containsKey(prerequisite)) {
                    errors.add(ref.subject().getDirectory() + " [skill " + skill.getId()
                            + "]: prerequisito inexistente: " + prerequisite);
                    continue;
                }
                graph.computeIfAbsent(prerequisite, ignored -> new ArrayList<>()).add(skill.getId());
            }
        }
        if (hasCycle(graph)) {
            errors.add("O grafo global de pre-requisitos contem ciclo");
        }
    }

    private void validateLessons(List<CatalogSnapshot.LessonRef> allLessons,
                                 Map<String, SkillDef> skillsByCode,
                                 List<String> errors) {
        Map<String, String> lessonBySkill = new HashMap<>();
        for (CatalogSnapshot.LessonRef ref : allLessons) {
            String location = ref.lesson().sourceFile();
            if (isBlank(ref.lesson().skillCode())) {
                errors.add(location + ": front matter 'skill:' obrigatorio");
                continue;
            }
            if (!skillsByCode.containsKey(ref.lesson().skillCode())) {
                errors.add(location + ": referencia skill inexistente: " + ref.lesson().skillCode());
            } else {
                String previous = lessonBySkill.putIfAbsent(
                        ref.lesson().skillCode(), ref.lesson().sourceFile());
                if (previous != null) {
                    errors.add(location + ": mais de uma licao para a skill "
                            + ref.lesson().skillCode() + " (arquivos: " + previous
                            + " e " + ref.lesson().sourceFile() + ")");
                }
            }
            if (isBlank(ref.lesson().title())) {
                errors.add(location + ": licao sem titulo");
            }
            if (isBlank(ref.lesson().body())) {
                errors.add(location + ": licao sem conteudo");
            }
        }
    }

    private void validateQuestions(List<CatalogSnapshot.QuestionRef> allQuestions,
                                   Map<String, SkillDef> skillsByCode,
                                   List<String> errors) {
        Set<String> questionIds = new HashSet<>();
        for (CatalogSnapshot.QuestionRef ref : allQuestions) {
            QuestionDef question = ref.question();
            String location = question.getSourceFile() + " [" + question.getId() + "]";
            if (isBlank(question.getId())) {
                errors.add(question.getSourceFile() + ": questao sem id");
                continue;
            }
            if (!questionIds.add(question.getId())) {
                errors.add(location + ": id de questao duplicado no catalogo global");
            }
            if (question.getType() == null || !QUESTION_TYPES.contains(question.getType())) {
                errors.add(location + ": tipo desconhecido: " + question.getType());
            }
            if (question.getDifficulty() == null || !DIFFICULTIES.contains(question.getDifficulty())) {
                errors.add(location + ": dificuldade desconhecida: " + question.getDifficulty());
            }
            if (isBlank(question.getStatement())) {
                errors.add(location + ": questao sem enunciado");
            }
            if (isBlank(question.getExplanation())) {
                errors.add(location + ": questao sem explicacao");
            }
            validateQuestionSkills(question, skillsByCode, location, errors);
            validateAnswer(question, location, errors);
        }
    }

    private void validateQuestionSkills(QuestionDef question, Map<String, SkillDef> skillsByCode,
                                        String location, List<String> errors) {
        List<String> skills = question.getSkills();
        if (skills == null || skills.isEmpty()) {
            errors.add(location + ": questao sem skill");
            return;
        }
        Set<String> seen = new HashSet<>();
        for (String skill : skills) {
            if (!seen.add(skill)) {
                errors.add(location + ": skill duplicada na lista: " + skill);
            }
            if (!skillsByCode.containsKey(skill)) {
                errors.add(location + ": referencia skill inexistente: " + skill);
            }
        }
        if (skills.size() > 1 && isBlank(question.getPrimarySkill())) {
            errors.add(location + ": primary_skill obrigatoria quando a questao tem mais de uma skill");
        }
        String primary = question.effectivePrimarySkill();
        if (primary != null && !seen.contains(primary)) {
            errors.add(location + ": primary_skill fora da lista de skills: " + primary);
        }
    }

    private void validateAnswer(QuestionDef question, String location, List<String> errors) {
        if (question.getType() == null) {
            return;
        }
        switch (question.getType()) {
            case "multiple_choice" -> validateMultipleChoice(question, location, errors);
            case "true_false" -> {
                Object answer = question.getAnswer();
                boolean valid = answer instanceof Boolean
                        || "true".equalsIgnoreCase(String.valueOf(answer))
                        || "false".equalsIgnoreCase(String.valueOf(answer));
                if (!valid) {
                    errors.add(location + ": gabarito true_false deve ser booleano");
                }
            }
            case "numeric" -> {
                Map<String, Object> answer = question.answerAsMap();
                if (answer == null || answer.get("type") == null || answer.get("value") == null) {
                    errors.add(location + ": gabarito numeric deve ser objeto com type e value");
                }
            }
            default -> {
                // Tipo desconhecido já foi reportado.
            }
        }
    }

    private void validateMultipleChoice(QuestionDef question, String location, List<String> errors) {
        List<OptionDef> options = question.getOptions();
        if (options == null || options.isEmpty()) {
            errors.add(location + ": multiple_choice sem alternativas");
            return;
        }
        Set<String> optionIds = new HashSet<>();
        for (OptionDef option : options) {
            if (isBlank(option.getId())) {
                errors.add(location + ": alternativa sem id");
                continue;
            }
            if (!optionIds.add(option.getId())) {
                errors.add(location + ": alternativa duplicada: " + option.getId());
            }
            if (isBlank(option.getText())) {
                errors.add(location + ": alternativa sem texto: " + option.getId());
            }
        }
        Object answer = question.getAnswer();
        if (answer == null) {
            errors.add(location + ": multiple_choice sem gabarito");
            return;
        }
        String answerId = answer.toString();
        if (!optionIds.contains(answerId)) {
            errors.add(location + ": gabarito '" + answerId + "' nao corresponde a nenhuma alternativa");
        }
    }

    private boolean hasCycle(Map<String, List<String>> graph) {
        Set<String> visited = new HashSet<>();
        Set<String> visiting = new HashSet<>();
        for (String id : graph.keySet()) {
            if (dfsCycle(graph, id, visited, visiting)) {
                return true;
            }
        }
        return false;
    }

    private boolean dfsCycle(Map<String, List<String>> graph, String id,
                             Set<String> visited, Set<String> visiting) {
        if (visiting.contains(id)) {
            return true;
        }
        if (visited.contains(id)) {
            return false;
        }
        visiting.add(id);
        for (String next : graph.getOrDefault(id, List.of())) {
            if (dfsCycle(graph, next, visited, visiting)) {
                return true;
            }
        }
        visiting.remove(id);
        visited.add(id);
        return false;
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }

    public record ValidationResult(boolean valid, List<String> errors, List<String> warnings) {}
}
