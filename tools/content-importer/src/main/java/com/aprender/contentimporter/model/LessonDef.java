package com.aprender.contentimporter.model;

public record LessonDef(
        String title,
        String skillCode,
        String body,
        int orderIndex,
        String sourceFile) {
}
