package com.aprender.contentimporter.reconcile;

import java.util.ArrayList;
import java.util.List;

/**
 * Freio de segurança para a reconciliação (ADR-0015): impede que um snapshot
 * truncado ou um diretório errado apague uma parte grande do catálogo.
 *
 * Regras:
 * <ul>
 *   <li>Snapshot completamente vazio (nenhum subject/skill/questão) com banco
 *       não vazio é recusado, a menos que {@code allowEmptySnapshot} seja usado.</li>
 *   <li>Para cada categoria (subjects, skills, questões, lições), a remoção de
 *       pelo menos {@value #ABSOLUTE_FLOOR} linhas <em>e</em> mais que
 *       {@code maxDeletePercent}% do total existente é recusada.</li>
 * </ul>
 *
 * Um catálogo pequeno (menos de {@value #ABSOLUTE_FLOOR} linhas) nunca é
 * bloqueado por percentual — em bases pequenas a exclusão é revisável a olho.
 */
public class DeleteGuard {

    public static final long ABSOLUTE_FLOOR = 10;
    public static final double DEFAULT_MAX_DELETE_PERCENT = 20.0;

    public record DeletePlan(long existingSubjects, long staleSubjects,
                             long existingSkills, long staleSkills,
                             long existingQuestions, long staleQuestions,
                             long existingLessons, long staleLessons,
                             boolean snapshotEmpty) {
    }

    private final double maxDeletePercent;
    private final boolean allowEmptySnapshot;

    public DeleteGuard(double maxDeletePercent, boolean allowEmptySnapshot) {
        if (maxDeletePercent < 0 || maxDeletePercent > 100) {
            throw new IllegalArgumentException(
                    "max-delete-percent deve estar entre 0 e 100, recebido: " + maxDeletePercent);
        }
        this.maxDeletePercent = maxDeletePercent;
        this.allowEmptySnapshot = allowEmptySnapshot;
    }

    public static DeleteGuard defaults() {
        return new DeleteGuard(DEFAULT_MAX_DELETE_PERCENT, false);
    }

    /**
     * Lança {@link DeleteGuardException} se o plano apagar demais. Não altera
     * o banco; é chamada antes de qualquer delete.
     */
    public void check(DeletePlan plan) {
        List<String> problems = new ArrayList<>();

        if (plan.snapshotEmpty()
                && (plan.existingSubjects() > 0 || plan.existingSkills() > 0
                        || plan.existingQuestions() > 0)
                && !allowEmptySnapshot) {
            problems.add("o snapshot nao tem subjects/skills/questoes, mas o banco tem "
                    + plan.existingSubjects() + " subject(s), " + plan.existingSkills()
                    + " skill(s) e " + plan.existingQuestions() + " questao(oes)");
        }

        checkCategory(problems, "subjects", plan.staleSubjects(), plan.existingSubjects());
        checkCategory(problems, "skills", plan.staleSkills(), plan.existingSkills());
        checkCategory(problems, "questoes", plan.staleQuestions(), plan.existingQuestions());
        checkCategory(problems, "licoes", plan.staleLessons(), plan.existingLessons());

        if (!problems.isEmpty()) {
            throw new DeleteGuardException(problems);
        }
    }

    private void checkCategory(List<String> problems, String name, long stale, long existing) {
        if (stale < ABSOLUTE_FLOOR || existing <= 0) {
            return;
        }
        double percent = 100.0 * stale / existing;
        if (percent > maxDeletePercent) {
            problems.add(name + ": removeria " + stale + " de " + existing
                    + " (" + Math.round(percent) + "%)");
        }
    }
}
