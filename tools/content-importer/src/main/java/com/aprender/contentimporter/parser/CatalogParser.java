package com.aprender.contentimporter.parser;

import com.aprender.contentimporter.model.CatalogSnapshot;
import com.aprender.contentimporter.model.ContentPack;
import com.aprender.contentimporter.model.LessonDef;
import com.aprender.contentimporter.model.QuestionDef;
import com.aprender.contentimporter.model.SubjectSnapshot;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Stream;

/**
 * Lê o catálogo inteiro em memória. Erros de arquivo são agregados para que a
 * validação global reporte o máximo de problemas antes de qualquer escrita.
 */
public final class CatalogParser {

    private final Path contentRoot;

    public CatalogParser(Path contentRoot) {
        this.contentRoot = contentRoot.toAbsolutePath();
    }

    public CatalogSnapshot parse() throws IOException {
        List<SubjectSnapshot> subjects = new ArrayList<>();
        List<String> errors = new ArrayList<>();

        for (Path subjectDir : discoverSubjectDirs(contentRoot)) {
            String discipline = subjectDir.getParent().getFileName().toString();
            String slug = subjectDir.getFileName().toString();

            ContentPack pack;
            try {
                pack = SkillsParser.parse(subjectDir.resolve("skills.yml"));
            } catch (Exception e) {
                errors.add(subjectDir.resolve("skills.yml") + ": " + message(e));
                pack = emptyPack(discipline, slug);
            }

            List<LessonDef> lessons = parseLessons(subjectDir, errors);
            List<QuestionDef> questions = parseQuestions(subjectDir, errors);
            subjects.add(new SubjectSnapshot(subjectDir, discipline, slug, pack, lessons, questions));
        }

        return new CatalogSnapshot(subjects, errors);
    }

    private List<LessonDef> parseLessons(Path subjectDir, List<String> errors) throws IOException {
        Path lessonsDir = subjectDir.resolve("lessons");
        if (!Files.isDirectory(lessonsDir)) {
            return List.of();
        }
        List<LessonDef> lessons = new ArrayList<>();
        try (Stream<Path> stream = Files.list(lessonsDir)) {
            List<Path> files = stream
                    .filter(path -> path.getFileName().toString().endsWith(".md"))
                    .sorted()
                    .toList();
            int index = 0;
            for (Path file : files) {
                index++;
                try {
                    lessons.add(LessonParser.parse(file, index));
                } catch (Exception e) {
                    errors.add(file + ": " + message(e));
                }
            }
        }
        return lessons;
    }

    private List<QuestionDef> parseQuestions(Path subjectDir, List<String> errors) throws IOException {
        Path questionsYml = subjectDir.resolve("questions").resolve("questoes.yml");
        if (!Files.isRegularFile(questionsYml)) {
            return List.of();
        }
        try {
            return QuestionsParser.parse(questionsYml);
        } catch (Exception e) {
            errors.add(questionsYml + ": " + message(e));
            return List.of();
        }
    }

    private List<Path> discoverSubjectDirs(Path root) throws IOException {
        try (Stream<Path> stream = Files.walk(root)) {
            return stream
                    .filter(Files::isDirectory)
                    .filter(path -> Files.isRegularFile(path.resolve("skills.yml")))
                    .sorted(Comparator.comparing(Path::toString))
                    .toList();
        }
    }

    private ContentPack emptyPack(String discipline, String slug) {
        ContentPack pack = new ContentPack();
        pack.setDiscipline(discipline);
        pack.setSubject(slug);
        pack.setTitle(slug);
        pack.setSkills(new ArrayList<>());
        return pack;
    }

    private String message(Exception e) {
        return e.getMessage() == null ? e.getClass().getSimpleName() : e.getMessage();
    }

    public static Path defaultContentRoot() {
        return Paths.get(System.getProperty(
                "content.root", System.getenv().getOrDefault("CONTENT_ROOT", "content")));
    }
}
