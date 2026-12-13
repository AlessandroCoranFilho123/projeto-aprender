package com.aprender.contentimporter;

import com.aprender.contentimporter.model.CatalogSnapshot;
import com.aprender.contentimporter.model.LessonDef;
import com.aprender.contentimporter.model.QuestionDef;
import com.aprender.contentimporter.model.SubjectSnapshot;
import com.aprender.contentimporter.parser.CatalogParser;
import com.aprender.contentimporter.publish.CatalogPublicationRepository;
import com.aprender.contentimporter.publish.ContentChecksum;
import com.aprender.contentimporter.reconcile.SnapshotReconciler;
import com.aprender.contentimporter.validator.Validator;
import tools.jackson.databind.ObjectMapper;

import java.nio.file.Files;
import java.nio.file.Path;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.sql.Statement;
import java.time.Duration;
import java.time.Instant;
import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

/**
 * CLI de importação: lê o catálogo inteiro, valida globalmente e reconcilia o
 * banco em uma transação (ADRs 0012–0016). O código de saída é 0 apenas em
 * sucesso completo.
 */
public class ContentImporter {

    private final ObjectMapper mapper = new ObjectMapper();
    private final Validator validator = new Validator();

    public static void main(String[] args) {
        ContentImporter importer = new ContentImporter();
        try {
            if (Arrays.asList(args).contains("--validate-only")) {
                importer.validateContent();
            } else {
                importer.run();
            }
        } catch (Exception e) {
            System.err.println("Falha na importacao: " + e.getMessage());
            System.exit(1);
        }
    }

    public ImportResult run() throws Exception {
        Instant startedAt = Instant.now();
        Path contentRoot = contentRoot();
        CatalogSnapshot snapshot = new CatalogParser(contentRoot).parse();
        String checksum = ContentChecksum.of(snapshot, mapper);
        Validator.ValidationResult validation = validator.validate(snapshot);

        if (!validation.valid()) {
            for (String error : validation.errors()) {
                System.err.println("  - " + error);
            }
            publishFailure(checksum, snapshotCounts(snapshot), startedAt,
                    String.join("; ", validation.errors()));
            throw new IllegalStateException(
                    "Validacao global falhou com " + validation.errors().size() + " erro(s)");
        }

        try (Connection conn = openConnection()) {
            conn.setAutoCommit(false);
            try {
                applyImportLock(conn);
                SnapshotReconciler.Reconciliation reconciliation =
                        new SnapshotReconciler(conn, mapper).reconcile(snapshot);
                Instant finishedAt = Instant.now();
                UUID publicationId = new CatalogPublicationRepository(conn, mapper)
                        .succeeded(gitCommit(), checksum, reconciliation.counts(), startedAt, finishedAt);
                conn.commit();
                printSummary(publicationId, checksum, startedAt, finishedAt, reconciliation);
                return new ImportResult(publicationId, checksum, reconciliation);
            } catch (Exception e) {
                conn.rollback();
                publishFailure(checksum, snapshotCounts(snapshot), startedAt, diagnostic(e));
                throw e;
            }
        }
    }

    /**
     * Valida o catálogo em disco sem tocar no banco. Usado pela CI para impedir
     * que conteúdo inválido seja mesclado.
     */
    public void validateContent() throws Exception {
        Path contentRoot = contentRoot();
        CatalogSnapshot snapshot = new CatalogParser(contentRoot).parse();
        Validator.ValidationResult validation = validator.validate(snapshot);
        if (!validation.valid()) {
            for (String error : validation.errors()) {
                System.err.println("  - " + error);
            }
            throw new IllegalStateException(
                    "Validacao de conteudo falhou com " + validation.errors().size() + " erro(s)");
        }
        System.out.println("Validacao de conteudo OK: "
                + snapshot.getSubjects().size() + " subject(s), "
                + snapshot.allSkills().size() + " skill(s), "
                + snapshot.allLessons().size() + " licao(oes), "
                + snapshot.allQuestions().size() + " questao(oes) em " + contentRoot);
        System.out.println("checksum=" + ContentChecksum.of(snapshot, mapper));
    }

    private void applyImportLock(Connection conn) throws SQLException {
        long timeoutMs = lockTimeoutMs();
        try (Statement statement = conn.createStatement()) {
            statement.execute("SET LOCAL lock_timeout = '" + timeoutMs + "ms'");
            statement.execute(
                    "SELECT pg_advisory_xact_lock(hashtext('projeto-aprender:content-import'))");
        }
    }

    private Connection openConnection() throws SQLException {
        return DriverManager.getConnection(
                DatabaseSettings.url(), DatabaseSettings.user(), DatabaseSettings.password());
    }

    private void publishFailure(String checksum, Map<String, Long> counts,
                                Instant startedAt, String error) {
        Instant finishedAt = Instant.now();
        try (Connection conn = openConnection()) {
            conn.setAutoCommit(true);
            new CatalogPublicationRepository(conn, mapper)
                    .failed(checksum, counts, startedAt, finishedAt, error);
        } catch (SQLException e) {
            System.err.println("Nao foi possivel registrar a falha em catalog_publication: "
                    + e.getClass().getSimpleName());
        }
    }

    private void printSummary(UUID publicationId, String checksum, Instant startedAt,
                              Instant finishedAt, SnapshotReconciler.Reconciliation reconciliation) {
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("publication", publicationId.toString());
        summary.put("status", "succeeded");
        summary.put("checksum", checksum);
        summary.put("commit", gitCommit());
        summary.put("durationMs", Duration.between(startedAt, finishedAt).toMillis());
        summary.putAll(reconciliation.counts());
        summary.put("versionsCreated", reconciliation.versionsCreated());
        summary.put("deletedQuestions", reconciliation.deletedQuestions());
        summary.put("deletedSkills", reconciliation.deletedSkills());
        summary.put("deletedSubjects", reconciliation.deletedSubjects());
        summary.put("deletedLessons", reconciliation.deletedLessons());
        System.out.println("Importacao concluida: " + summary);
    }

    private Map<String, Long> snapshotCounts(CatalogSnapshot snapshot) {
        Map<String, Long> counts = new LinkedHashMap<>();
        long skills = 0;
        long prerequisites = 0;
        long lessons = 0;
        long questions = 0;
        long questionSkills = 0;
        long options = 0;
        for (SubjectSnapshot subject : snapshot.getSubjects()) {
            skills += subject.getPack().getSkills().size();
            for (var skill : subject.getPack().getSkills()) {
                prerequisites += skill.getPrerequisites() == null ? 0 : skill.getPrerequisites().size();
            }
            lessons += subject.getLessons().size();
            questions += subject.getQuestions().size();
            for (QuestionDef question : subject.getQuestions()) {
                questionSkills += question.getSkills() == null ? 0 : question.getSkills().size();
                options += question.getOptions() == null ? 0 : question.getOptions().size();
            }
        }
        counts.put("subjects", (long) snapshot.getSubjects().size());
        counts.put("skills", skills);
        counts.put("prerequisites", prerequisites);
        counts.put("lessons", lessons);
        counts.put("questions", questions);
        counts.put("questionSkills", questionSkills);
        counts.put("questionVersions", questions);
        counts.put("questionOptions", options);
        return counts;
    }

    private long lockTimeoutMs() {
        String raw = System.getProperty("import.lock.timeout.ms",
                System.getenv().getOrDefault("IMPORT_LOCK_TIMEOUT_MS", "10000"));
        try {
            return Math.max(1, Long.parseLong(raw.trim()));
        } catch (NumberFormatException e) {
            return 10_000;
        }
    }

    private String gitCommit() {
        String fromEnvironment = DatabaseSettings.firstNonBlank(
                System.getenv("GIT_COMMIT"),
                System.getenv("RENDER_GIT_COMMIT"),
                System.getenv("SOURCE_VERSION"));
        if (fromEnvironment != null) {
            return fromEnvironment;
        }
        try {
            Process process = new ProcessBuilder("git", "rev-parse", "HEAD")
                    .directory(Path.of("").toAbsolutePath().toFile())
                    .redirectErrorStream(true)
                    .start();
            if (!process.waitFor(2, TimeUnit.SECONDS)) {
                process.destroyForcibly();
                return null;
            }
            String output = new String(process.getInputStream().readAllBytes()).trim();
            return process.exitValue() == 0 && !output.isBlank() ? output : null;
        } catch (Exception e) {
            return null;
        }
    }

    private String diagnostic(Exception e) {
        if (e instanceof SQLException sqlException) {
            return "Erro de banco (SQLState " + sqlException.getSQLState() + "): "
                    + sqlException.getClass().getSimpleName();
        }
        return e.getMessage() == null ? e.getClass().getSimpleName() : e.getMessage();
    }

    private Path contentRoot() {
        Path contentRoot = CatalogParser.defaultContentRoot().toAbsolutePath();
        if (!Files.isDirectory(contentRoot)) {
            throw new IllegalStateException(
                    "Diretorio de conteudo nao encontrado: " + contentRoot);
        }
        return contentRoot;
    }

    public record ImportResult(UUID publicationId, String checksum,
                               SnapshotReconciler.Reconciliation reconciliation) {
    }
}
