package com.aprender.contentimporter.reconcile;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

class DeleteGuardTest {

    private final DeleteGuard guard = DeleteGuard.defaults();

    private static DeleteGuard.DeletePlan plan(long existingSubjects, long staleSubjects,
                                               long existingSkills, long staleSkills,
                                               long existingQuestions, long staleQuestions,
                                               long existingLessons, long staleLessons,
                                               boolean snapshotEmpty) {
        return new DeleteGuard.DeletePlan(
                existingSubjects, staleSubjects,
                existingSkills, staleSkills,
                existingQuestions, staleQuestions,
                existingLessons, staleLessons,
                snapshotEmpty);
    }

    @Test
    void passesWhenNothingIsDeleted() {
        assertDoesNotThrow(() -> guard.check(
                plan(10, 0, 400, 0, 30, 0, 400, 0, false)));
    }

    @Test
    void smallCatalogsBelowTheAbsoluteFloorAreAlwaysAllowed() {
        // 9 de 20 questões (45%): acima do percentual, mas abaixo do piso absoluto.
        assertDoesNotThrow(() -> guard.check(plan(2, 1, 5, 2, 20, 9, 5, 4, false)));
    }

    @Test
    void blocksWhenManyRowsWouldBeDeletedAboveTheThreshold() {
        DeleteGuardException error = assertThrows(DeleteGuardException.class, () ->
                guard.check(plan(10, 1, 100, 25, 40, 12, 100, 0, false)));

        assertTrue(error.problems().stream().anyMatch(p -> p.startsWith("skills:")));
        assertTrue(error.problems().stream().anyMatch(p -> p.startsWith("questoes:")));
        assertTrue(error.problems().stream().noneMatch(p -> p.startsWith("subjects:")));
    }

    @Test
    void blocksTenOfTenWhenPercentThresholdExceeded() {
        assertThrows(DeleteGuardException.class, () ->
                guard.check(plan(10, 10, 100, 0, 40, 0, 100, 0, true)));
    }

    @Test
    void refusesAnEmptySnapshotAgainstANonEmptyDatabase() {
        DeleteGuardException error = assertThrows(DeleteGuardException.class, () ->
                guard.check(plan(5, 5, 434, 434, 28, 28, 434, 434, true)));

        assertTrue(error.getMessage().contains("snapshot"));
        assertTrue(error.getMessage().contains("--allow-empty-snapshot"));
    }

    @Test
    void emptySnapshotIsAllowedWithTheExplicitOverride() {
        DeleteGuard allow = new DeleteGuard(100.0, true);
        assertDoesNotThrow(() -> allow.check(
                plan(5, 5, 434, 434, 28, 28, 434, 434, true)));
    }

    @Test
    void emptySnapshotAgainstEmptyDatabaseIsFine() {
        assertDoesNotThrow(() -> guard.check(plan(0, 0, 0, 0, 0, 0, 0, 0, true)));
    }

    @Test
    void zeroPercentToleratesOnlyTheAbsoluteFloor() {
        DeleteGuard strict = new DeleteGuard(0.0, false);
        // Abaixo do piso absoluto: permitido mesmo com 0%.
        assertDoesNotThrow(() -> strict.check(plan(0, 0, 100, 9, 100, 9, 0, 0, false)));
        // Acima do piso: mesmo uma remoção pequena é recusada com 0%.
        assertThrows(DeleteGuardException.class, () ->
                strict.check(plan(0, 0, 100, 10, 100, 0, 0, 0, false)));
    }

    @Test
    void invalidPercentIsRejected() {
        assertThrows(IllegalArgumentException.class, () -> new DeleteGuard(-1, false));
        assertThrows(IllegalArgumentException.class, () -> new DeleteGuard(101, false));
    }
}
