package com.aprender.contentimporter.model;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

/**
 * Snapshot de um subject lido do disco, antes de qualquer validação global.
 */
public class SubjectSnapshot {

    private final Path directory;
    private final String discipline;
    private final String slug;
    private final ContentPack pack;
    private final List<LessonDef> lessons;
    private final List<QuestionDef> questions;

    public SubjectSnapshot(Path directory, String discipline, String slug, ContentPack pack) {
        this(directory, discipline, slug, pack, new ArrayList<>(), new ArrayList<>());
    }

    public SubjectSnapshot(Path directory, String discipline, String slug, ContentPack pack,
                           List<LessonDef> lessons, List<QuestionDef> questions) {
        this.directory = directory;
        this.discipline = discipline;
        this.slug = slug;
        this.pack = pack;
        this.lessons = lessons;
        this.questions = questions;
    }

    public Path getDirectory() { return directory; }
    public String getDiscipline() { return discipline; }
    public String getSlug() { return slug; }
    public ContentPack getPack() { return pack; }
    public List<LessonDef> getLessons() { return lessons; }
    public List<QuestionDef> getQuestions() { return questions; }
}
