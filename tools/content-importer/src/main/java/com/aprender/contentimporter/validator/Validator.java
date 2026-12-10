package com.aprender.contentimporter.validator;

import com.aprender.contentimporter.model.ContentPack;
import com.aprender.contentimporter.model.QuestionDef;
import com.aprender.contentimporter.model.SkillDef;
import java.util.*;

public class Validator {

    public ValidationResult validate(ContentPack pack) {
        List<String> errors = new ArrayList<>();
        List<String> warnings = new ArrayList<>();

        if (pack.getSkills() == null || pack.getSkills().isEmpty()) {
            errors.add("Nenhuma habilidade definida no content pack");
            return new ValidationResult(false, errors, warnings);
        }

        // 1. IDs únicos de skills
        Set<String> skillIds = new HashSet<>();
        for (SkillDef skill : pack.getSkills()) {
            if (skill.getId() == null || skill.getId().isBlank()) {
                errors.add("Skill sem ID: " + skill.getName());
                continue;
            }
            if (!skillIds.add(skill.getId())) {
                errors.add("ID de skill duplicado: " + skill.getId());
            }
        }

        // 2. Toda skill referenciada como prereq existe
        for (SkillDef skill : pack.getSkills()) {
            if (skill.getPrerequisites() != null) {
                for (String prereqId : skill.getPrerequisites()) {
                    if (!skillIds.contains(prereqId)) {
                        errors.add("Skill '" + skill.getId() + "' referencia prerequisito inexistente: " + prereqId);
                    }
                }
            }
        }

        // 3. Ausência de ciclos no grafo de prerequisitos (DFS)
        if (hasCycle(pack.getSkills())) {
            errors.add("O grafo de pre-requisitos de habilidades contem ciclos");
        }

        // Questões (se houver arquivo de questoes carregado separadamente, validado no Importer)
        // Aqui validamos apenas consistencia basica se questions vierem no pack
        // (no formato atual, questoes estao em arquivo separado)

        return new ValidationResult(errors.isEmpty(), errors, warnings);
    }

    private boolean hasCycle(List<SkillDef> skills) {
        Map<String, List<String>> graph = new HashMap<>();
        Set<String> allIds = new HashSet<>();
        for (SkillDef s : skills) {
            allIds.add(s.getId());
            graph.putIfAbsent(s.getId(), new ArrayList<>());
            if (s.getPrerequisites() != null) {
                for (String p : s.getPrerequisites()) {
                    graph.computeIfAbsent(p, k -> new ArrayList<>()).add(s.getId());
                }
            }
        }

        Set<String> visited = new HashSet<>();
        Set<String> recStack = new HashSet<>();
        for (String id : allIds) {
            if (dfsCycle(graph, id, visited, recStack)) {
                return true;
            }
        }
        return false;
    }

    private boolean dfsCycle(Map<String, List<String>> graph, String id,
                             Set<String> visited, Set<String> recStack) {
        if (recStack.contains(id)) return true;
        if (visited.contains(id)) return false;
        visited.add(id);
        recStack.add(id);
        for (String neighbor : graph.getOrDefault(id, List.of())) {
            if (dfsCycle(graph, neighbor, visited, recStack)) return true;
        }
        recStack.remove(id);
        return false;
    }

    public void validateQuestion(QuestionDef q, Set<String> knownSkillIds, List<String> errors) {
        if (q.getId() == null || q.getId().isBlank()) {
            errors.add("Questao sem ID");
            return;
        }
        if (q.getType() == null || q.getType().isBlank()) {
            errors.add("Questao '" + q.getId() + "' sem tipo");
        }
        if (q.getSkills() == null || q.getSkills().isEmpty()) {
            errors.add("Questao '" + q.getId() + "' nao vinculada a nenhuma habilidade");
        } else {
            for (String skillId : q.getSkills()) {
                if (!knownSkillIds.contains(skillId)) {
                    errors.add("Questao '" + q.getId() + "' referencia skill inexistente: " + skillId);
                }
            }
        }
        if (q.getStatement() == null || q.getStatement().isBlank()) {
            errors.add("Questao '" + q.getId() + "' sem enunciado");
        }
        if (q.getExplanation() == null || q.getExplanation().isBlank()) {
            errors.add("Questao '" + q.getId() + "' sem explicacao");
        }

        // Gabarito coerente com o tipo
        switch (q.getType()) {
            case "multiple_choice" -> {
                if (q.getOptions() == null || q.getOptions().isEmpty()) {
                    errors.add("Questao '" + q.getId() + "' (multiple_choice) sem alternativas");
                } else {
                    long correct = q.getOptions().stream()
                            .filter(o -> Boolean.TRUE.equals(parseBoolean(o.getText() == null ? null : null)))
                            .count();
                    // verificacao simples: answer deve ser um option_id existente
                    Object ans = q.getAnswer();
                    if (ans == null) {
                        errors.add("Questao '" + q.getId() + "' (multiple_choice) sem gabarito");
                    } else {
                        String answerStr = ans.toString();
                        boolean existsOption = q.getOptions().stream()
                                .anyMatch(o -> answerStr.equals(o.getId()));
                        if (!existsOption) {
                            errors.add("Questao '" + q.getId() + "' gabarito '" + answerStr +
                                    "' nao corresponde a nenhuma alternativa");
                        }
                    }
                }
            }
            case "true_false" -> {
                Object ans = q.getAnswer();
                if (ans == null) {
                    errors.add("Questao '" + q.getId() + "' (true_false) sem gabarito");
                } else if (!(ans instanceof Boolean) && !"true".equalsIgnoreCase(ans.toString())
                        && !"false".equalsIgnoreCase(ans.toString())) {
                    errors.add("Questao '" + q.getId() + "' (true_false) gabarito nao e booleano: " + ans);
                }
            }
            case "numeric" -> {
                Object ans = q.getAnswer();
                if (ans == null) {
                    errors.add("Questao '" + q.getId() + "' (numeric) sem gabarito");
                } else if (!(ans instanceof Map)) {
                    errors.add("Questao '" + q.getId() + "' (numeric) gabarito deve ser objeto com type/value");
                }
            }
            default -> errors.add("Questao '" + q.getId() + "' tipo desconhecido: " + q.getType());
        }
    }

    private Boolean parseBoolean(String s) {
        if (s == null) return null;
        return Boolean.parseBoolean(s);
    }

    public record ValidationResult(boolean valid, List<String> errors, List<String> warnings) {}
}