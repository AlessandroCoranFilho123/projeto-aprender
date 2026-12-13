package com.aprender.contentimporter.model;

import java.util.ArrayList;
import java.util.List;

/**
 * Catálogo inteiro lido em memória antes da validação global e da escrita.
 */
public class CatalogSnapshot {

    private final List<SubjectSnapshot> subjects;
    private final List<String> parseErrors;

    public CatalogSnapshot(List<SubjectSnapshot> subjects, List<String> parseErrors) {
        this.subjects = subjects;
        this.parseErrors = parseErrors;
    }

    public List<SubjectSnapshot> getSubjects() { return subjects; }
    public List<String> getParseErrors() { return parseErrors; }

    public List<SkillRef> allSkills() {
        List<SkillRef> skills = new ArrayList<>();
        for (SubjectSnapshot subject : subjects) {
            for (SkillDef skill : subject.getPack().getSkills()) {
                skills.add(new SkillRef(subject, skill));
            }
        }
        return skills;
    }

    public List<QuestionRef> allQuestions() {
        List<QuestionRef> questions = new ArrayList<>();
        for (SubjectSnapshot subject : subjects) {
            for (QuestionDef question : subject.getQuestions()) {
                questions.add(new QuestionRef(subject, question));
            }
        }
        return questions;
    }

    public List<LessonRef> allLessons() {
        List<LessonRef> lessons = new ArrayList<>();
        for (SubjectSnapshot subject : subjects) {
            for (LessonDef lesson : subject.getLessons()) {
                lessons.add(new LessonRef(subject, lesson));
            }
        }
        return lessons;
    }

    public record SkillRef(SubjectSnapshot subject, SkillDef skill) {}
    public record QuestionRef(SubjectSnapshot subject, QuestionDef question) {}
    public record LessonRef(SubjectSnapshot subject, LessonDef lesson) {}
}
