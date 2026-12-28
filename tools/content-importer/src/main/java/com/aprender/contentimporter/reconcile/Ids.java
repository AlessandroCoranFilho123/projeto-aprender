package com.aprender.contentimporter.reconcile;

import java.nio.charset.StandardCharsets;
import java.util.UUID;

/**
 * IDs determinísticos já usados pelo importador desde a v1.
 */
public final class Ids {

    private Ids() {
    }

    public static UUID from(String value) {
        return UUID.nameUUIDFromBytes(value.getBytes(StandardCharsets.UTF_8));
    }

    public static UUID subject(String discipline, String slug) {
        return from(discipline + "::" + slug);
    }

    public static UUID subjectResource(UUID contentNodeId, String url) {
        return from("subject_resource::" + contentNodeId + "::" + url);
    }

    public static UUID skill(String code) {
        return from(code);
    }

    public static UUID skillResource(UUID skillId, String url) {
        return from("skill_resource::" + skillId + "::" + url);
    }

    public static UUID lesson(UUID skillId) {
        return from("lesson::" + skillId);
    }

    public static UUID question(String questionCode) {
        return from("question::" + questionCode);
    }

    public static UUID questionVersion(String questionCode, int versionNumber) {
        return from("question_version::" + questionCode + "::" + versionNumber);
    }

    public static UUID questionOption(UUID questionVersionId, String optionId) {
        return from("question_option::" + questionVersionId + "::" + optionId);
    }
}
