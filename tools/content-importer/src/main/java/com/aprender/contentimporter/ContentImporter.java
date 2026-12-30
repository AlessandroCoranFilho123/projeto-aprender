package com.aprender.contentimporter;

import com.aprender.contentimporter.model.CatalogSnapshot;
import com.aprender.contentimporter.model.LessonDef;
import com.aprender.contentimporter.model.QuestionDef;
import com.aprender.contentimporter.model.SubjectSnapshot;
import com.aprender.contentimporter.parser.CatalogParser;
import com.aprender.contentimporter.publish.CatalogPublicationRepository;
import com.aprender.contentimporter.publish.ContentChecksum;
import com.aprender.contentimporter.reconcile.DeleteGuard;
import com.aprender.contentimporter.reconcile.DeleteGuardException;
import com.aprender.contentimporter.reconcile.SnapshotReconciler;
import com.aprender.contentimporter.validator.Validator;
import tools.jackson.databind.ObjectMapper;

import java.nio.file.Files;
import java.nio.file.Path;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.time.Duration;
import java.time.Instant;
import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;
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

    private static void printWarnings(Validator.ValidationResult validation) {
        for (String warning : validation.warnings()) {
            System.out.println("AVISO: " + warning);
        }
    }

    /**
     * Uso:
     * <pre>
     *   --validate-only            valida o catálogo sem tocar no banco
     *   --plan                     simula a reconciliação e desfaz (nada é gravado)
     *   --max-delete-percent=NN    teto de remoção por categoria (padrão 20)
     *   --allow-empty-snapshot     permite apagar o catálogo com snapshot vazio
     * </pre>
     * O freio padrão recusa apagar mais de {@value DeleteGuard#DEFAULT_MAX_DELETE_PERCENT}%
     * (e pelo menos {@value DeleteGuard#ABSOLUTE_FLOOR} linhas) de qualquer categoria.
     */
    public static void main(String[] args) {
        ContentImporter importer = new ContentImporter();
        try {
            if (hasFlag(args, "--validate-only")) {
                importer.validateContent();
            } else {
                importer.run(args);
            }
        } catch (DeleteGuardException guardFailure) {
            System.err.println("Falha na importacao: " + guardFailure.getMessage());
            System.exit(2);
        } catch (Exception e) {
            System.err.println("Falha na importacao: " + e.getMessage());
            System.exit(1);
        }
    }

    public ImportResult run() throws Exception {
        return run(new String[0]);
    }

    public ImportResult run(String[] args) throws Exception {
        Instant startedAt = Instant.now();
        boolean planOnly = hasFlag(args, "--plan");
        double maxDeletePercent = optionValue(args, "--max-delete-percent",
                DeleteGuard.DEFAULT_MAX_DELETE_PERCENT);
        boolean allowEmpty = hasFlag(args, "--allow-empty-snapshot");
        DeleteGuard guard = new DeleteGuard(maxDeletePercent, allowEmpty);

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
        printWarnings(validation);

        try (Connection conn = openConnection()) {
            conn.setAutoCommit(false);
            try {
                applyImportLock(conn);
                // Curto-circuito: conteudo inalterado desde a ultima publicacao
                // bem-sucedida (mesmo checksum canonico) com catalogo preenchido
                // nao precisa de reconciliacao — percorrer as ~18 mil questoes
                // existentes linha a linha custaria milhares de round-trips (~30ms
                // cada ate o Neon) sem nenhuma gravacao. Registra a publicacao
                // no-op (mesmo checksum, commit atual) e encerra.
                if (!planOnly && isUnchangedSinceLastPublication(conn, checksum)) {
                    Instant noOpFinishedAt = Instant.now();
                    Map<String, Long> noOpCounts = snapshotCounts(snapshot);
                    UUID noOpId = new CatalogPublicationRepository(conn, mapper)
                            .succeeded(gitCommit(), checksum, noOpCounts, startedAt, noOpFinishedAt);
                    conn.commit();
                    System.out.println("Conteudo inalterado desde a ultima publicacao "
                            + "(checksum=" + checksum + "); nenhuma gravacao necessaria. "
                            + "Publicacao no-op: " + noOpId);
                    return new ImportResult(noOpId, checksum,
                            new SnapshotReconciler.Reconciliation(
                                    noOpCounts, 0, 0, 0, 0, 0),
                            true);
                }
                SnapshotReconciler.Reconciliation reconciliation =
                        new SnapshotReconciler(conn, mapper, guard).reconcile(snapshot);
                if (planOnly) {
                    conn.rollback();
                    printPlan(startedAt, reconciliation);
                    return new ImportResult(null, checksum, reconciliation, false);
                }
                Instant finishedAt = Instant.now();
                UUID publicationId = new CatalogPublicationRepository(conn, mapper)
                        .succeeded(gitCommit(), checksum, reconciliation.counts(), startedAt, finishedAt);
                conn.commit();
                printSummary(publicationId, checksum, startedAt, finishedAt, reconciliation);
                return new ImportResult(publicationId, checksum, reconciliation, false);
            } catch (DeleteGuardException guardFailure) {
                // O freio atuou antes de qualquer escrita: nada a registrar.
                conn.rollback();
                throw guardFailure;
            } catch (Exception e) {
                conn.rollback();
                publishFailure(checksum, snapshotCounts(snapshot), startedAt, diagnostic(e));
                throw e;
            }
        }
    }

    private static boolean hasFlag(String[] args, String name) {
        return args != null && Arrays.asList(args).contains(name);
    }

    private static double optionValue(String[] args, String name, double fallback) {
        if (args == null) {
            return fallback;
        }
        String prefix = name + "=";
        for (String arg : args) {
            if (arg.startsWith(prefix)) {
                try {
                    return Double.parseDouble(arg.substring(prefix.length()).trim());
                } catch (NumberFormatException e) {
                    throw new IllegalArgumentException(
                            "Valor invalido para " + name + ": " + arg);
                }
            }
        }
        return fallback;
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
        printWarnings(validation);
        System.out.println("Validacao de conteudo OK: "
                + snapshot.getSubjects().size() + " subject(s), "
                + snapshot.allSkills().size() + " skill(s), "
                + snapshot.allLessons().size() + " licao(oes), "
                + snapshot.allQuestions().size() + " questao(oes) em " + contentRoot);
        System.out.println("checksum=" + ContentChecksum.of(snapshot, mapper));
    }

    /**
     * True quando a ultima publicacao bem-sucedida tem o mesmo checksum do
     * conteudo atual e o catalogo nao esta vazio (a contagem protege contra
     * banco esvaziado/resetado com publicacoes residuais).
     */
    private static boolean isUnchangedSinceLastPublication(Connection conn, String checksum)
            throws SQLException {
        String latest;
        try (Statement statement = conn.createStatement();
             ResultSet rs = statement.executeQuery(
                     "select content_checksum from catalog_publication "
                             + "where status = 'succeeded' "
                             + "order by finished_at desc, started_at desc limit 1")) {
            latest = rs.next() ? rs.getString(1).trim() : null;
        }
        if (latest == null || !latest.equals(checksum)) {
            return false;
        }
        try (Statement statement = conn.createStatement();
             ResultSet rs = statement.executeQuery("select 1 from content_node limit 1")) {
            return rs.next();
        }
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
        Properties props = new Properties();
        props.setProperty("user", DatabaseSettings.user());
        props.setProperty("password", DatabaseSettings.password());
        // Funde cada lote de INSERTs em um statement multi-linha. Sem isso o
        // import do catálogo completo faz dezenas de milhares de round-trips
        // (~30ms cada até o Neon) e o job estoura o timeout mesmo com 45min.
        props.setProperty("reWriteBatchedInserts", "true");
        return DriverManager.getConnection(DatabaseSettings.url(), props);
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

    private void printPlan(Instant startedAt, SnapshotReconciler.Reconciliation reconciliation) {
        Map<String, Object> plan = new LinkedHashMap<>();
        plan.put("mode", "plan");
        plan.put("committed", false);
        plan.put("durationMs", Duration.between(startedAt, Instant.now()).toMillis());
        plan.put("deletedQuestions", reconciliation.deletedQuestions());
        plan.put("deletedSkills", reconciliation.deletedSkills());
        plan.put("deletedSubjects", reconciliation.deletedSubjects());
        plan.put("deletedLessons", reconciliation.deletedLessons());
        plan.put("result", "ROLLBACK; reexecute sem --plan para aplicar");
        System.out.println("Plano de importacao (nada foi gravado): " + plan);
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

    /**
     * @param noOp true quando o conteudo estava inalterado desde a ultima
     *             publicacao bem-sucedida e nenhuma gravacao foi necessaria
     *             (apenas a publicacao no-op foi registrada)
     */
    public record ImportResult(UUID publicationId, String checksum,
                               SnapshotReconciler.Reconciliation reconciliation,
                               boolean noOp) {
    }
}
