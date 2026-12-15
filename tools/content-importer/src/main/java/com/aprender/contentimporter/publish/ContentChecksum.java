package com.aprender.contentimporter.publish;

import com.aprender.contentimporter.model.CatalogSnapshot;
import com.aprender.contentimporter.model.LessonDef;
import com.aprender.contentimporter.model.QuestionDef;
import com.aprender.contentimporter.model.ResourceDef;
import com.aprender.contentimporter.model.SkillDef;
import com.aprender.contentimporter.model.SubjectSnapshot;
import tools.jackson.databind.ObjectMapper;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Checksum SHA-256 do snapshot normalizado e ordenado (ADR-0015). É a base do
 * ETag de conteúdo (ADR-0019): reimportações idênticas mantêm o mesmo hash.
 */
public final class ContentChecksum {

    private ContentChecksum() {
    }

    public static String of(CatalogSnapshot snapshot, ObjectMapper mapper) {
        Map<String, Object> root = new LinkedHashMap<>();
        List<Map<String, Object>> subjects = new ArrayList<>();
        snapshot.getSubjects().stream()
                .sorted(Comparator.comparing(SubjectSnapshot::getDiscipline)
                        .thenComparing(SubjectSnapshot::getSlug))
                .forEach(subject -> subjects.add(subject(subject)));
        root.put("subjects", subjects);
        return sha256(CanonicalJson.of(mapper, root));
    }

    private static Map<String, Object> subject(SubjectSnapshot subject) {
        Map<String, Object> out = new LinkedHashMap<>();
        out.put("discipline", subject.getDiscipline());
        out.put("subject", subject.getSlug());
        out.put("title", subject.getPack().getTitle());
        out.put("description", subject.getPack().getDescription());
        out.put("order_index", subject.getPack().getOrderIndex());

        List<Map<String, Object>> resources = new ArrayList<>();
        subject.getPack().getResources().stream()
                .sorted(Comparator.comparing(resource ->
                        resource.getUrl() == null ? "" : resource.getUrl()))
                .forEach(resource -> resources.add(resource(resource)));
        out.put("resources", resources);

        List<Map<String, Object>> skills = new ArrayList<>();
        subject.getPack().getSkills().stream()
                .sorted(Comparator.comparing(SkillDef::getId))
                .forEach(skill -> skills.add(skill(skill)));
        out.put("skills", skills);

        List<Map<String, Object>> lessons = new ArrayList<>();
        subject.getLessons().stream()
                .sorted(Comparator.comparing(LessonDef::skillCode)
                        .thenComparing(LessonDef::title))
                .forEach(lesson -> lessons.add(lesson(lesson)));
        out.put("lessons", lessons);

        List<Map<String, Object>> questions = new ArrayList<>();
        subject.getQuestions().stream()
                .sorted(Comparator.comparing(QuestionDef::getId))
                .forEach(question -> questions.add(question(question)));
        out.put("questions", questions);
        return out;
    }

    private static Map<String, Object> resource(ResourceDef resource) {
        Map<String, Object> out = new LinkedHashMap<>();
        out.put("title", resource.getTitle());
        out.put("url", resource.getUrl());
        out.put("kind", resource.getKind());
        return out;
    }

    private static Map<String, Object> skill(SkillDef skill) {
        Map<String, Object> out = new LinkedHashMap<>();
        out.put("id", skill.getId());
        out.put("name", skill.getName());
        out.put("description", skill.getDescription());
        out.put("order_index", skill.getOrderIndex());
        List<String> prerequisites = skill.getPrerequisites() == null
                ? List.of()
                : skill.getPrerequisites().stream().sorted().toList();
        out.put("prerequisites", prerequisites);
        return out;
    }

    private static Map<String, Object> lesson(LessonDef lesson) {
        Map<String, Object> out = new LinkedHashMap<>();
        out.put("skill", lesson.skillCode());
        out.put("title", lesson.title());
        out.put("body", lesson.body());
        out.put("order_index", lesson.orderIndex());
        return out;
    }

    private static Map<String, Object> question(QuestionDef question) {
        Map<String, Object> out = new LinkedHashMap<>();
        out.put("id", question.getId());
        out.put("type", question.getType());
        out.put("difficulty", question.getDifficulty());
        List<String> skills = question.getSkills() == null
                ? List.of()
                : question.getSkills().stream().sorted().toList();
        out.put("skills", skills);
        out.put("primary_skill", question.effectivePrimarySkill());
        out.put("statement", normalize(question.getStatement()));
        out.put("explanation", normalize(question.getExplanation()));
        out.put("answer", question.getAnswer());
        List<Map<String, Object>> options = new ArrayList<>();
        if (question.getOptions() != null) {
            question.getOptions().stream()
                    .sorted(Comparator.comparing(option -> option.getId() == null ? "" : option.getId()))
                    .forEach(option -> {
                        Map<String, Object> optionOut = new LinkedHashMap<>();
                        optionOut.put("id", option.getId());
                        optionOut.put("text", normalize(option.getText()));
                        optionOut.put("common_error", normalize(option.getCommonError()));
                        options.add(optionOut);
                    });
        }
        out.put("options", options);
        return out;
    }

    public static String sha256(String value) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(value.getBytes(StandardCharsets.UTF_8));
            StringBuilder hex = new StringBuilder(hash.length * 2);
            for (byte b : hash) {
                hex.append(Character.forDigit((b >> 4) & 0xF, 16));
                hex.append(Character.forDigit(b & 0xF, 16));
            }
            return hex.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException("SHA-256 indisponivel", e);
        }
    }

    public static String normalize(String value) {
        return value == null ? null : value.replace("\r\n", "\n");
    }
}
