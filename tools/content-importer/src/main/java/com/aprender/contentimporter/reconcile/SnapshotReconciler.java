package com.aprender.contentimporter.reconcile;

import com.aprender.contentimporter.model.CatalogSnapshot;
import com.aprender.contentimporter.model.LessonDef;
import com.aprender.contentimporter.model.OptionDef;
import com.aprender.contentimporter.model.QuestionDef;
import com.aprender.contentimporter.model.ResourceDef;
import com.aprender.contentimporter.model.SkillDef;
import com.aprender.contentimporter.model.SubjectSnapshot;
import com.aprender.contentimporter.publish.CanonicalJson;
import com.aprender.contentimporter.publish.ContentChecksum;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;

/**
 * Reconcilia o snapshot com o banco em uma única transação (ADR-0015):
 * upserts, substituição de relações e deletes na ordem inversa das FKs.
 * Versões históricas de questões existentes são preservadas (ADR-0012).
 */
public class SnapshotReconciler {

    /** Teto de parâmetros por statement, abaixo do limite do protocolo PostgreSQL (65535). */
    private static final int PARAMETER_BUDGET = 60_000;

    private final Connection conn;
    private final ObjectMapper mapper;
    private final DeleteGuard guard;

    public SnapshotReconciler(Connection conn, ObjectMapper mapper) {
        this(conn, mapper, DeleteGuard.defaults());
    }

    public SnapshotReconciler(Connection conn, ObjectMapper mapper, DeleteGuard guard) {
        this.conn = conn;
        this.mapper = mapper;
        this.guard = guard;
    }

    public Reconciliation reconcile(CatalogSnapshot snapshot) throws Exception {
        Map<String, SubjectSnapshot> subjectsByKey = indexSubjects(snapshot);
        Map<String, SkillDef> skillsByCode = indexSkills(snapshot);
        Map<String, QuestionDef> questionsByCode = indexQuestions(snapshot);
        Map<String, UUID> existingSubjectIds = loadSubjectIds();
        Map<String, UUID> existingSkillIds = loadSkillIds();
        Map<String, UUID> existingQuestionIds = loadQuestionIds();

        DeleteSummary deletes = deleteStaleContent(
                snapshot, subjectsByKey, skillsByCode, questionsByCode, existingSubjectIds,
                existingSkillIds, existingQuestionIds);

        Map<String, UUID> subjectIds = upsertSubjects(subjectsByKey, existingSubjectIds);
        replaceSubjectResources(subjectsByKey, subjectIds);
        Map<String, UUID> skillIds = upsertSkills(snapshot, skillsByCode, subjectIds, existingSkillIds);
        replaceSkillResources(snapshot, skillIds);
        replacePrerequisites(snapshot, skillIds);
        upsertLessons(snapshot, skillIds);

        int versionsCreated = 0;
        List<QuestionDef> freshQuestions = new ArrayList<>();
        for (CatalogSnapshot.QuestionRef ref : snapshot.allQuestions()) {
            QuestionDef question = ref.question();
            UUID existingId = existingQuestionIds.get(question.getId());
            if (existingId != null) {
                versionsCreated += upsertExistingQuestion(question, skillIds, existingId);
            } else {
                freshQuestions.add(question);
            }
        }
        versionsCreated += insertFreshQuestions(freshQuestions, skillIds);

        Map<String, Long> counts = loadCounts();
        return new Reconciliation(counts, versionsCreated, deletes.questions,
                deletes.skills, deletes.subjects, deletes.lessons);
    }

    /* ---------- índices do snapshot ---------- */

    private Map<String, SubjectSnapshot> indexSubjects(CatalogSnapshot snapshot) {
        Map<String, SubjectSnapshot> result = new LinkedHashMap<>();
        for (SubjectSnapshot subject : snapshot.getSubjects()) {
            result.put(subject.getDiscipline() + "::" + subject.getSlug(), subject);
        }
        return result;
    }

    private Map<String, SkillDef> indexSkills(CatalogSnapshot snapshot) {
        Map<String, SkillDef> result = new LinkedHashMap<>();
        for (CatalogSnapshot.SkillRef ref : snapshot.allSkills()) {
            result.put(ref.skill().getId(), ref.skill());
        }
        return result;
    }

    private Map<String, QuestionDef> indexQuestions(CatalogSnapshot snapshot) {
        Map<String, QuestionDef> result = new LinkedHashMap<>();
        for (CatalogSnapshot.QuestionRef ref : snapshot.allQuestions()) {
            result.put(ref.question().getId(), ref.question());
        }
        return result;
    }

    /* ---------- estado atual ---------- */

    private Map<String, UUID> loadSubjectIds() throws SQLException {
        Map<String, UUID> result = new HashMap<>();
        try (PreparedStatement ps = conn.prepareStatement(
                "SELECT id, discipline, slug FROM content_node WHERE type = 'subject'");
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) {
                result.put(rs.getString("discipline") + "::" + rs.getString("slug"),
                        (UUID) rs.getObject("id"));
            }
        }
        return result;
    }

    private Map<String, UUID> loadSkillIds() throws SQLException {
        Map<String, UUID> result = new HashMap<>();
        try (PreparedStatement ps = conn.prepareStatement("SELECT id, code FROM skill");
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) {
                result.put(rs.getString("code"), (UUID) rs.getObject("id"));
            }
        }
        return result;
    }

    private Map<String, UUID> loadQuestionIds() throws SQLException {
        Map<String, UUID> result = new HashMap<>();
        try (PreparedStatement ps = conn.prepareStatement("SELECT id, slug FROM question");
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) {
                result.put(rs.getString("slug"), (UUID) rs.getObject("id"));
            }
        }
        return result;
    }

    /* ---------- deletes ---------- */

    private DeleteSummary deleteStaleContent(CatalogSnapshot snapshot,
                                             Map<String, SubjectSnapshot> subjectsByKey,
                                             Map<String, SkillDef> skillsByCode,
                                             Map<String, QuestionDef> questionsByCode,
                                             Map<String, UUID> existingSubjectIds,
                                             Map<String, UUID> existingSkillIds,
                                             Map<String, UUID> existingQuestionIds) throws SQLException {
        // 1) Planeja as remoções (sem escrever) e aplica o freio antes de apagar nada.
        List<UUID> staleQuestionIds = new ArrayList<>();
        for (Map.Entry<String, UUID> entry : existingQuestionIds.entrySet()) {
            if (!questionsByCode.containsKey(entry.getKey())) {
                staleQuestionIds.add(entry.getValue());
            }
        }
        List<UUID> staleSkillIds = new ArrayList<>();
        for (Map.Entry<String, UUID> entry : existingSkillIds.entrySet()) {
            if (!skillsByCode.containsKey(entry.getKey())) {
                staleSkillIds.add(entry.getValue());
            }
        }
        List<UUID> staleSubjectIds = new ArrayList<>();
        for (Map.Entry<String, UUID> entry : existingSubjectIds.entrySet()) {
            if (!subjectsByKey.containsKey(entry.getKey())) {
                staleSubjectIds.add(entry.getValue());
            }
        }
        // Lições cujo skill some pela remoção do próprio skill não entram na conta,
        // para não contar a mesma lição duas vezes no retentor nem no resumo.
        List<UUID> staleLessonIds = staleLessonIds(snapshot, existingSkillIds,
                new HashSet<>(staleSkillIds));

        guard.check(new DeleteGuard.DeletePlan(
                existingSubjectIds.size(), staleSubjectIds.size(),
                existingSkillIds.size(), staleSkillIds.size(),
                existingQuestionIds.size(), staleQuestionIds.size(),
                count("lesson"), staleLessonIds.size(),
                snapshot.getSubjects().isEmpty()
                        && snapshot.allSkills().isEmpty()
                        && snapshot.allQuestions().isEmpty()));

        // 2) Executa as remoções aprovadas, na ordem inversa das FKs.
        int deletedQuestions = 0;
        for (UUID questionId : staleQuestionIds) {
            deleteQuestion(questionId);
            deletedQuestions++;
        }

        int deletedSkills = 0;
        int deletedLessons = 0;
        for (UUID skillId : staleSkillIds) {
            deletedLessons += deleteSkill(skillId);
            deletedSkills++;
        }

        int deletedSubjects = 0;
        for (UUID contentNodeId : staleSubjectIds) {
            deleteSubject(contentNodeId);
            deletedSubjects++;
        }
        for (UUID lessonId : staleLessonIds) {
            execute("DELETE FROM lesson WHERE id = ?", lessonId);
        }
        return new DeleteSummary(deletedQuestions, deletedSkills, deletedSubjects,
                deletedLessons + staleLessonIds.size());
    }

    private void deleteQuestion(UUID questionId) throws SQLException {
        execute("DELETE FROM question_option WHERE question_version_id IN "
                + "(SELECT id FROM question_version WHERE question_id = ?)", questionId);
        execute("DELETE FROM question_version WHERE question_id = ?", questionId);
        execute("DELETE FROM question_skill WHERE question_id = ?", questionId);
        execute("DELETE FROM question WHERE id = ?", questionId);
    }

    private int deleteSkill(UUID skillId) throws SQLException {
        execute("DELETE FROM skill_resource WHERE skill_id = ?", skillId);
        execute("DELETE FROM question_skill WHERE skill_id = ?", skillId);
        execute("DELETE FROM skill_prerequisite WHERE skill_id = ? OR prerequisite_skill_id = ?",
                skillId, skillId);
        int lessons = execute("DELETE FROM lesson WHERE skill_id = ?", skillId);
        execute("DELETE FROM skill WHERE id = ?", skillId);
        return lessons;
    }

    private void deleteSubject(UUID contentNodeId) throws SQLException {
        execute("DELETE FROM subject_resource WHERE content_node_id = ?", contentNodeId);
        execute("DELETE FROM content_node WHERE id = ?", contentNodeId);
    }

    private List<UUID> staleLessonIds(CatalogSnapshot snapshot,
                                      Map<String, UUID> existingSkillIds,
                                      Set<UUID> deletingSkillIds) throws SQLException {
        Set<UUID> keep = new HashSet<>();
        for (CatalogSnapshot.LessonRef ref : snapshot.allLessons()) {
            UUID skillId = existingSkillIds.getOrDefault(
                    ref.lesson().skillCode(), Ids.skill(ref.lesson().skillCode()));
            keep.add(Ids.lesson(skillId));
        }
        List<UUID> stale = new ArrayList<>();
        try (PreparedStatement ps = conn.prepareStatement("SELECT id, skill_id FROM lesson");
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) {
                UUID id = (UUID) rs.getObject("id");
                UUID skillId = (UUID) rs.getObject("skill_id");
                if (keep.contains(id)) {
                    continue;
                }
                if (skillId != null && deletingSkillIds.contains(skillId)) {
                    // A lição será removida junto com o skill; não conta duas vezes.
                    continue;
                }
                stale.add(id);
            }
        }
        return stale;
    }

    /* ---------- upserts ---------- */

    private Map<String, UUID> upsertSubjects(Map<String, SubjectSnapshot> subjectsByKey,
                                             Map<String, UUID> existingSubjectIds) throws SQLException {
        Map<String, UUID> result = new HashMap<>();
        for (Map.Entry<String, SubjectSnapshot> entry : subjectsByKey.entrySet()) {
            SubjectSnapshot subject = entry.getValue();
            UUID id = existingSubjectIds.getOrDefault(entry.getKey(),
                    Ids.subject(subject.getDiscipline(), subject.getSlug()));
            String sql = existingSubjectIds.containsKey(entry.getKey())
                    ? "UPDATE content_node SET parent_id = NULL, type = 'subject', title = ?, "
                    + "slug = ?, discipline = ?, order_index = ? WHERE id = ?"
                    : "INSERT INTO content_node (id, parent_id, type, title, slug, discipline, order_index) "
                    + "VALUES (?, NULL, 'subject', ?, ?, ?, ?)";
            try (PreparedStatement ps = conn.prepareStatement(sql)) {
                if (existingSubjectIds.containsKey(entry.getKey())) {
                    ps.setString(1, subject.getPack().getTitle());
                    ps.setString(2, subject.getSlug());
                    ps.setString(3, subject.getDiscipline());
                    ps.setInt(4, subject.getPack().getOrderIndex());
                    ps.setObject(5, id);
                } else {
                    ps.setObject(1, id);
                    ps.setString(2, subject.getPack().getTitle());
                    ps.setString(3, subject.getSlug());
                    ps.setString(4, subject.getDiscipline());
                    ps.setInt(5, subject.getPack().getOrderIndex());
                }
                ps.executeUpdate();
            }
            result.put(entry.getKey(), id);
        }
        return result;
    }

    /**
     * Espelha os recursos externos do tema. O URL é a chave estável dentro do
     * subject; mudar título ou tipo atualiza a mesma linha e remover o recurso
     * do YAML apaga a linha correspondente.
     */
    private void replaceSubjectResources(Map<String, SubjectSnapshot> subjectsByKey,
                                         Map<String, UUID> subjectIds) throws SQLException {
        for (Map.Entry<String, SubjectSnapshot> entry : subjectsByKey.entrySet()) {
            UUID contentNodeId = subjectIds.get(entry.getKey());
            List<ResourceDef> desired = entry.getValue().getPack().getResources();
            Map<String, UUID> existing = new HashMap<>();
            try (PreparedStatement ps = conn.prepareStatement(
                    "SELECT id, url FROM subject_resource WHERE content_node_id = ?")) {
                ps.setObject(1, contentNodeId);
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) {
                        existing.put(rs.getString("url"), (UUID) rs.getObject("id"));
                    }
                }
            }

            Set<String> desiredUrls = new HashSet<>();
            int orderIndex = 0;
            for (ResourceDef resource : desired) {
                String url = resource.getUrl();
                if (url == null || !desiredUrls.add(url)) {
                    continue;
                }
                UUID resourceId = existing.get(url);
                if (resourceId == null) {
                    execute("INSERT INTO subject_resource "
                                    + "(id, content_node_id, title, url, kind, order_index) "
                                    + "VALUES (?, ?, ?, ?, ?, ?)",
                            Ids.subjectResource(contentNodeId, url), contentNodeId,
                            resource.getTitle(), url, resource.getKind(), orderIndex);
                } else {
                    execute("UPDATE subject_resource SET title = ?, kind = ?, order_index = ? "
                                    + "WHERE id = ?",
                            resource.getTitle(), resource.getKind(), orderIndex, resourceId);
                }
                orderIndex++;
            }

            for (Map.Entry<String, UUID> current : existing.entrySet()) {
                if (!desiredUrls.contains(current.getKey())) {
                    execute("DELETE FROM subject_resource WHERE id = ?", current.getValue());
                }
            }
        }
    }

    /** Espelha os recursos externos de cada habilidade. O URL é a chave estável dentro da skill. */
    private void replaceSkillResources(CatalogSnapshot snapshot, Map<String, UUID> skillIds)
            throws SQLException {
        for (CatalogSnapshot.SkillRef ref : snapshot.allSkills()) {
            UUID skillId = skillIds.get(ref.skill().getId());
            List<ResourceDef> desired = ref.skill().getResources();
            if (desired == null || desired.isEmpty()) {
                // Nenhum recurso declarado: remove os existentes, se houver
                try (PreparedStatement ps = conn.prepareStatement(
                        "SELECT id, url FROM skill_resource WHERE skill_id = ?")) {
                    ps.setObject(1, skillId);
                    try (ResultSet rs = ps.executeQuery()) {
                        while (rs.next()) {
                            execute("DELETE FROM skill_resource WHERE id = ?",
                                    rs.getObject("id"));
                        }
                    }
                }
                continue;
            }
            Map<String, UUID> existing = new HashMap<>();
            try (PreparedStatement ps = conn.prepareStatement(
                    "SELECT id, url FROM skill_resource WHERE skill_id = ?")) {
                ps.setObject(1, skillId);
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) {
                        existing.put(rs.getString("url"), (UUID) rs.getObject("id"));
                    }
                }
            }

            Set<String> desiredUrls = new HashSet<>();
            int orderIndex = 0;
            for (ResourceDef resource : desired) {
                String url = resource.getUrl();
                if (url == null || !desiredUrls.add(url)) {
                    continue;
                }
                UUID resourceId = existing.get(url);
                if (resourceId == null) {
                    execute("INSERT INTO skill_resource "
                                    + "(id, skill_id, title, url, kind, order_index) "
                                    + "VALUES (?, ?, ?, ?, ?, ?)",
                            Ids.skillResource(skillId, url), skillId,
                            resource.getTitle(), url, resource.getKind(), orderIndex);
                } else {
                    execute("UPDATE skill_resource SET title = ?, kind = ?, order_index = ? "
                                    + "WHERE id = ?",
                            resource.getTitle(), resource.getKind(), orderIndex, resourceId);
                }
                orderIndex++;
            }

            for (Map.Entry<String, UUID> current : existing.entrySet()) {
                if (!desiredUrls.contains(current.getKey())) {
                    execute("DELETE FROM skill_resource WHERE id = ?", current.getValue());
                }
            }
        }
    }

    private Map<String, UUID> upsertSkills(CatalogSnapshot snapshot, Map<String, SkillDef> skillsByCode,
                                           Map<String, UUID> subjectIds,
                                           Map<String, UUID> existingSkillIds) throws SQLException {
        Map<String, UUID> result = new HashMap<>();
        for (CatalogSnapshot.SkillRef ref : snapshot.allSkills()) {
            SkillDef skill = ref.skill();
            String key = ref.subject().getDiscipline() + "::" + ref.subject().getSlug();
            UUID contentNodeId = subjectIds.get(key);
            UUID id = existingSkillIds.getOrDefault(skill.getId(), Ids.skill(skill.getId()));
            String sql = existingSkillIds.containsKey(skill.getId())
                    ? "UPDATE skill SET content_node_id = ?, name = ?, description = ?, order_index = ? "
                    + "WHERE id = ?"
                    : "INSERT INTO skill (id, content_node_id, code, name, description, order_index) "
                    + "VALUES (?, ?, ?, ?, ?, ?)";
            try (PreparedStatement ps = conn.prepareStatement(sql)) {
                if (existingSkillIds.containsKey(skill.getId())) {
                    ps.setObject(1, contentNodeId);
                    ps.setString(2, skill.getName());
                    ps.setString(3, skill.getDescription());
                    ps.setInt(4, skill.getOrderIndex());
                    ps.setObject(5, id);
                } else {
                    ps.setObject(1, id);
                    ps.setObject(2, contentNodeId);
                    ps.setString(3, skill.getId());
                    ps.setString(4, skill.getName());
                    ps.setString(5, skill.getDescription());
                    ps.setInt(6, skill.getOrderIndex());
                }
                ps.executeUpdate();
            }
            result.put(skill.getId(), id);
        }
        return result;
    }

    private void replacePrerequisites(CatalogSnapshot snapshot, Map<String, UUID> skillIds)
            throws SQLException {
        for (CatalogSnapshot.SkillRef ref : snapshot.allSkills()) {
            UUID skillId = skillIds.get(ref.skill().getId());
            Set<UUID> desired = new HashSet<>();
            if (ref.skill().getPrerequisites() != null) {
                for (String code : ref.skill().getPrerequisites()) {
                    UUID prerequisite = skillIds.get(code);
                    if (prerequisite != null) {
                        desired.add(prerequisite);
                    }
                }
            }
            Set<UUID> existing = new HashSet<>();
            try (PreparedStatement ps = conn.prepareStatement(
                    "SELECT prerequisite_skill_id FROM skill_prerequisite WHERE skill_id = ?")) {
                ps.setObject(1, skillId);
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) {
                        existing.add((UUID) rs.getObject(1));
                    }
                }
            }
            for (UUID stale : existing) {
                if (!desired.contains(stale)) {
                    execute("DELETE FROM skill_prerequisite WHERE skill_id = ? AND prerequisite_skill_id = ?",
                            skillId, stale);
                }
            }
            for (UUID missing : desired) {
                if (!existing.contains(missing)) {
                    execute("INSERT INTO skill_prerequisite (skill_id, prerequisite_skill_id) VALUES (?, ?)",
                            skillId, missing);
                }
            }
        }
    }

    private void upsertLessons(CatalogSnapshot snapshot, Map<String, UUID> skillIds) throws SQLException {
        for (SubjectSnapshot subject : snapshot.getSubjects()) {
            for (LessonDef lesson : subject.getLessons()) {
                UUID skillId = skillIds.get(lesson.skillCode());
                if (skillId == null) {
                    continue;
                }
                UUID id = Ids.lesson(skillId);
                String sql = "SELECT id FROM lesson WHERE id = ?";
                boolean exists;
                try (PreparedStatement ps = conn.prepareStatement(sql)) {
                    ps.setObject(1, id);
                    try (ResultSet rs = ps.executeQuery()) {
                        exists = rs.next();
                    }
                }
                if (exists) {
                    try (PreparedStatement ps = conn.prepareStatement(
                            "UPDATE lesson SET skill_id = ?, title = ?, content_markdown = ?, order_index = ? "
                                    + "WHERE id = ?")) {
                        ps.setObject(1, skillId);
                        ps.setString(2, lesson.title());
                        ps.setString(3, lesson.body());
                        ps.setInt(4, lesson.orderIndex());
                        ps.setObject(5, id);
                        ps.executeUpdate();
                    }
                } else {
                    try (PreparedStatement ps = conn.prepareStatement(
                            "INSERT INTO lesson (id, skill_id, title, content_markdown, order_index) "
                                    + "VALUES (?, ?, ?, ?, ?)")) {
                        ps.setObject(1, id);
                        ps.setObject(2, skillId);
                        ps.setString(3, lesson.title());
                        ps.setString(4, lesson.body());
                        ps.setInt(5, lesson.orderIndex());
                        ps.executeUpdate();
                    }
                }
            }
        }
    }

    /* ---------- questões e versões ---------- */

    /**
     * Atualiza questão já existente e cria nova versão quando o conteúdo mudou
     * (versões históricas são preservadas, ADR-0012). Questões inéditas passam
     * por {@link #insertFreshQuestions}, que as grava em lote.
     */
    private int upsertExistingQuestion(QuestionDef question, Map<String, UUID> skillIds,
                                       UUID questionId) throws Exception {
        String primaryCode = question.effectivePrimarySkill();
        UUID primarySkillId = skillIds.get(primaryCode);

        try (PreparedStatement ps = conn.prepareStatement(
                "UPDATE question SET primary_skill_id = ?, type = ?, difficulty = ?, slug = ? "
                        + "WHERE id = ?")) {
            ps.setObject(1, primarySkillId);
            ps.setString(2, question.getType());
            ps.setString(3, question.getDifficulty());
            ps.setString(4, question.getId());
            ps.setObject(5, questionId);
            ps.executeUpdate();
        }

        replaceQuestionSkills(questionId, question, skillIds);

        Optional<VersionRow> current = currentVersion(questionId);
        List<Map<String, Object>> snapshotOptions = snapshotOptions(question);
        String snapshotContent = contentHash(question.getStatement(), question.getAnswer(),
                question.getExplanation(), snapshotOptions);

        if (current.isPresent()
                && current.get().contentHash().equals(snapshotContent)) {
            return 0;
        }

        int nextVersion = nextVersionNumber(questionId);
        execute("UPDATE question_version SET is_current = FALSE WHERE question_id = ? AND is_current = TRUE",
                questionId);
        UUID versionId = Ids.questionVersion(question.getId(), nextVersion);
        String answerJson = mapper.writeValueAsString(question.getAnswer());
        try (PreparedStatement ps = conn.prepareStatement(
                "INSERT INTO question_version (id, question_id, version_number, statement_md, "
                        + "answer_json, explanation_md, created_at, is_current) "
                        + "VALUES (?, ?, ?, ?, ?::jsonb, ?, CURRENT_TIMESTAMP, TRUE)")) {
            ps.setObject(1, versionId);
            ps.setObject(2, questionId);
            ps.setInt(3, nextVersion);
            ps.setString(4, question.getStatement());
            ps.setString(5, answerJson);
            ps.setString(6, question.getExplanation());
            ps.executeUpdate();
        }
        insertOptions(versionId, question);
        return 1;
    }

    /**
     * Insere questões inéditas em lote. Questão nova não tem linhas correlatas
     * no banco, então os SELECTs de reconciliação (versão atual, próximo número
     * de versão, skills existentes) são pulados e os INSERTs viram batches.
     * Sem isso, um catálogo de milhares de questões faz dezenas de milhares de
     * round-trips individuais — a ~30ms cada até o Neon, o job de import da CI
     * estourava o timeout mesmo com 45 minutos (runs #5 e #6).
     *
     * <p>Semântica idêntica ao caminho individual: cada questão inédita recebe
     * exatamente uma versão ({@code version_number = 1}, {@code is_current}).
     */
    private int insertFreshQuestions(List<QuestionDef> questions,
                                     Map<String, UUID> skillIds) throws Exception {
        if (questions.isEmpty()) {
            return 0;
        }
        List<Object[]> questionRows = new ArrayList<>(questions.size());
        List<Object[]> questionSkillRows = new ArrayList<>();
        List<Object[]> versionRows = new ArrayList<>(questions.size());
        List<Object[]> optionRows = new ArrayList<>();
        for (QuestionDef question : questions) {
            UUID questionId = Ids.question(question.getId());
            questionRows.add(new Object[] {
                    questionId,
                    skillIds.get(question.effectivePrimarySkill()),
                    question.getType(),
                    question.getDifficulty(),
                    question.getId()});

            Set<UUID> skills = new HashSet<>();
            if (question.getSkills() != null) {
                for (String code : question.getSkills()) {
                    UUID skillId = skillIds.get(code);
                    if (skillId != null) {
                        skills.add(skillId);
                    }
                }
            }
            for (UUID skillId : skills) {
                questionSkillRows.add(new Object[] {questionId, skillId});
            }

            UUID versionId = Ids.questionVersion(question.getId(), 1);
            versionRows.add(new Object[] {
                    versionId,
                    questionId,
                    1,
                    question.getStatement(),
                    mapper.writeValueAsString(question.getAnswer()),
                    question.getExplanation()});

            if (question.getOptions() != null) {
                for (OptionDef option : question.getOptions()) {
                    boolean correct = question.getAnswer() != null
                            && question.getAnswer().toString().equals(option.getId());
                    optionRows.add(new Object[] {
                            Ids.questionOption(versionId, option.getId()),
                            versionId,
                            option.getId(),
                            option.getText(),
                            correct,
                            option.getCommonError()});
                }
            }
        }

        executeBatch("INSERT INTO question (id, primary_skill_id, type, difficulty, slug) "
                + "VALUES (?, ?, ?, ?, ?)", questionRows);
        executeBatch("INSERT INTO question_skill (question_id, skill_id) VALUES (?, ?)",
                questionSkillRows);
        executeBatch("INSERT INTO question_version (id, question_id, version_number, statement_md, "
                + "answer_json, explanation_md, created_at, is_current) "
                + "VALUES (?, ?, ?, ?, ?::jsonb, ?, CURRENT_TIMESTAMP, TRUE)", versionRows);
        executeBatch("INSERT INTO question_option (id, question_version_id, option_id, text_md, "
                + "is_correct, common_error) VALUES (?, ?, ?, ?, ?, ?)", optionRows);
        return questions.size();
    }

    /**
     * Executa um lote de INSERTs idênticos em pedaços, mantendo cada statement
     * abaixo do limite de 65535 parâmetros do protocolo PostgreSQL. Com
     * {@code reWriteBatchedInserts=true} (ver {@code ContentImporter}) cada
     * pedaço vira um único INSERT multi-linha: um round-trip por pedaço.
     */
    private void executeBatch(String sql, List<Object[]> rows) throws SQLException {
        if (rows.isEmpty()) {
            return;
        }
        int paramsPerRow = rows.get(0).length;
        int maxRowsPerStatement = Math.max(1, PARAMETER_BUDGET / paramsPerRow);
        try (PreparedStatement ps = conn.prepareStatement(sql)) {
            for (int start = 0; start < rows.size(); start += maxRowsPerStatement) {
                int end = Math.min(start + maxRowsPerStatement, rows.size());
                for (int i = start; i < end; i++) {
                    Object[] row = rows.get(i);
                    for (int column = 0; column < row.length; column++) {
                        ps.setObject(column + 1, row[column]);
                    }
                    ps.addBatch();
                }
                ps.executeBatch();
            }
        }
    }

    private void replaceQuestionSkills(UUID questionId, QuestionDef question,
                                       Map<String, UUID> skillIds) throws SQLException {
        Set<UUID> desired = new HashSet<>();
        if (question.getSkills() != null) {
            for (String code : question.getSkills()) {
                UUID skillId = skillIds.get(code);
                if (skillId != null) {
                    desired.add(skillId);
                }
            }
        }
        Set<UUID> existing = new HashSet<>();
        try (PreparedStatement ps = conn.prepareStatement(
                "SELECT skill_id FROM question_skill WHERE question_id = ?")) {
            ps.setObject(1, questionId);
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    existing.add((UUID) rs.getObject(1));
                }
            }
        }
        for (UUID stale : existing) {
            if (!desired.contains(stale)) {
                execute("DELETE FROM question_skill WHERE question_id = ? AND skill_id = ?",
                        questionId, stale);
            }
        }
        for (UUID missing : desired) {
            if (!existing.contains(missing)) {
                execute("INSERT INTO question_skill (question_id, skill_id) VALUES (?, ?)",
                        questionId, missing);
            }
        }
    }

    private Optional<VersionRow> currentVersion(UUID questionId) throws Exception {
        try (PreparedStatement ps = conn.prepareStatement(
                "SELECT id, version_number, statement_md, answer_json::text AS answer_text, explanation_md "
                        + "FROM question_version WHERE question_id = ? AND is_current = TRUE")) {
            ps.setObject(1, questionId);
            try (ResultSet rs = ps.executeQuery()) {
                if (!rs.next()) {
                    return Optional.empty();
                }
                UUID versionId = (UUID) rs.getObject("id");
                int versionNumber = rs.getInt("version_number");
                String statement = rs.getString("statement_md");
                String answerText = rs.getString("answer_text");
                String explanation = rs.getString("explanation_md");
                Object answer = mapper.readTree(answerText);
                List<Map<String, Object>> options = new ArrayList<>();
                try (PreparedStatement opt = conn.prepareStatement(
                        "SELECT option_id, text_md, is_correct, common_error FROM question_option "
                                + "WHERE question_version_id = ? ORDER BY option_id")) {
                    opt.setObject(1, versionId);
                    try (ResultSet ors = opt.executeQuery()) {
                        while (ors.next()) {
                            Map<String, Object> option = new LinkedHashMap<>();
                            option.put("id", ors.getString("option_id"));
                            option.put("text", ContentChecksum.normalize(ors.getString("text_md")));
                            option.put("common_error", ContentChecksum.normalize(ors.getString("common_error")));
                            option.put("is_correct", ors.getBoolean("is_correct"));
                            options.add(option);
                        }
                    }
                }
                return Optional.of(new VersionRow(versionNumber,
                        contentHash(statement, answer, explanation, options)));
            }
        }
    }

    private int nextVersionNumber(UUID questionId) throws SQLException {
        try (PreparedStatement ps = conn.prepareStatement(
                "SELECT COALESCE(MAX(version_number), 0) + 1 FROM question_version WHERE question_id = ?")) {
            ps.setObject(1, questionId);
            try (ResultSet rs = ps.executeQuery()) {
                rs.next();
                return rs.getInt(1);
            }
        }
    }

    private void insertOptions(UUID versionId, QuestionDef question) throws SQLException {
        if (question.getOptions() == null) {
            return;
        }
        for (OptionDef option : question.getOptions()) {
            boolean correct = question.getAnswer() != null
                    && question.getAnswer().toString().equals(option.getId());
            UUID optionId = Ids.questionOption(versionId, option.getId());
            try (PreparedStatement ps = conn.prepareStatement(
                    "INSERT INTO question_option (id, question_version_id, option_id, text_md, "
                            + "is_correct, common_error) VALUES (?, ?, ?, ?, ?, ?)")) {
                ps.setObject(1, optionId);
                ps.setObject(2, versionId);
                ps.setString(3, option.getId());
                ps.setString(4, option.getText());
                ps.setBoolean(5, correct);
                ps.setString(6, option.getCommonError());
                ps.executeUpdate();
            }
        }
    }

    private List<Map<String, Object>> snapshotOptions(QuestionDef question) {
        List<Map<String, Object>> options = new ArrayList<>();
        if (question.getOptions() == null) {
            return options;
        }
        for (OptionDef option : question.getOptions()) {
            Map<String, Object> out = new LinkedHashMap<>();
            out.put("id", option.getId());
            out.put("text", ContentChecksum.normalize(option.getText()));
            out.put("common_error", ContentChecksum.normalize(option.getCommonError()));
            out.put("is_correct", question.getAnswer() != null
                    && question.getAnswer().toString().equals(option.getId()));
            options.add(out);
        }
        options.sort(Comparator.comparing(option -> String.valueOf(option.get("id"))));
        return options;
    }

    private String contentHash(String statement, Object answer, String explanation,
                               List<Map<String, Object>> options) throws Exception {
        JsonNode answerNode = answer instanceof JsonNode node ? node : mapper.valueToTree(answer);
        Map<String, Object> content = new LinkedHashMap<>();
        content.put("statement", ContentChecksum.normalize(statement));
        content.put("answer", answerNode);
        content.put("explanation", ContentChecksum.normalize(explanation));
        content.put("options", options);
        return CanonicalJson.of(mapper, content);
    }

    /* ---------- contagens ---------- */

    private Map<String, Long> loadCounts() throws SQLException {
        Map<String, Long> counts = new LinkedHashMap<>();
        counts.put("subjects", count("content_node WHERE type = 'subject'"));
        counts.put("subjectResources", count("subject_resource"));
        counts.put("skills", count("skill"));
        counts.put("skillResources", count("skill_resource"));
        counts.put("prerequisites", count("skill_prerequisite"));
        counts.put("lessons", count("lesson"));
        counts.put("questions", count("question"));
        counts.put("questionSkills", count("question_skill"));
        counts.put("questionVersions", count("question_version"));
        counts.put("questionOptions", count("question_option"));
        return counts;
    }

    private long count(String tableAndWhere) throws SQLException {
        try (PreparedStatement ps = conn.prepareStatement("SELECT count(*) FROM " + tableAndWhere);
             ResultSet rs = ps.executeQuery()) {
            rs.next();
            return rs.getLong(1);
        }
    }

    private int execute(String sql, Object... args) throws SQLException {
        try (PreparedStatement ps = conn.prepareStatement(sql)) {
            for (int i = 0; i < args.length; i++) {
                ps.setObject(i + 1, args[i]);
            }
            return ps.executeUpdate();
        }
    }

    private record VersionRow(int versionNumber, String contentHash) {
    }

    private record DeleteSummary(int questions, int skills, int subjects, int lessons) {
    }

    public record Reconciliation(Map<String, Long> counts, int versionsCreated,
                                 int deletedQuestions, int deletedSkills, int deletedSubjects,
                                 int deletedLessons) {
    }
}
