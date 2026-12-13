package com.aprender.backend.dto;

import java.util.Locale;
import java.util.Optional;

/** Enum fechado do contrato (ADR-0017). */
public enum Difficulty {
    easy,
    medium,
    hard;

    public static Optional<Difficulty> parse(String raw) {
        if (raw == null || raw.isBlank()) {
            return Optional.empty();
        }
        try {
            return Optional.of(Difficulty.valueOf(raw.trim().toLowerCase(Locale.ROOT)));
        } catch (IllegalArgumentException e) {
            return Optional.empty();
        }
    }
}
