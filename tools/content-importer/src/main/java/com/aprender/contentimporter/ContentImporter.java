package com.aprender.contentimporter;

import com.aprender.contentimporter.model.ContentPack;
import com.aprender.contentimporter.model.OptionDef;
import com.aprender.contentimporter.model.QuestionDef;
import com.aprender.contentimporter.model.SkillDef;
import com.aprender.contentimporter.validator.Validator;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.yaml.snakeyaml.Yaml;

import java.io.*;
import java.nio.file.*;
import java.sql.*;
import java.util.*;
import java.util.UUID;
import java.util.stream.Collectors;

public class ContentImporter {

    private static final String CONTENT_ROOT = System.getProperty("content.root", "content");
    private static final String JDBC_URL = System.getProperty("db.url", "jdbc:postgresql://localhost:5432/aprender");
    private static final String JDBC_USER = System.getProperty("db.user", "aprender");
    private static final String JDBC_PASS = System.getProperty("db.pass", "aprender");

    private final ObjectMapper objectMapper = new ObjectMapper();
    private final Validator validator = new Validator();

    public static void main(String[] args) throws Exception {
        ContentImporter importer = new ContentImporter();
        importer.run();
    }

    public void run() throws Exception {
        Path contentRoot = Paths.get(CONTENT_ROOT);
        if (!Files.isDirectory(contentRoot)) {
            throw new IllegalStateException("Diretorio de conteudo nao encontrado: " + contentRoot.toAbsolutePath());
        }

        // Descobre disciplinas/materias: content/<discipline>/<subject>/
        try (var stream = Files.walk(contentRoot)) {
            List<Path> subjectDirs = stream
                    .filter(Files::isDirectory)
                    .filter(p -> {
                        Path skillsYml = p.resolve("skills.yml");
                        return Files.isRegularFile(skillsYml);
                    })
                    .collect(Collectors.toList());

            if (subjectDirs.isEmpty()) {
                System.out.println("Nenhum skills.yml encontrado em " + contentRoot.toAbsolutePath());
                return;
            }

            try (Connection conn = DriverManager.getConnection(JDBC_URL, JDBC_USER, JDBC_PASS)) {
                conn.setAutoCommit(false);

                for (Path subjectDir : subjectDirs) {
                    importSubject(conn, subjectDir);
                }

                conn.commit();
                System.out.println("Importacao concluida com sucesso.");
            } catch (SQLException e) {
                System.err.println("Erro durante a importacao: " + e.getMessage());
                throw e;
            }
        }
    }

    private void importSubject(Connection conn, Path subjectDir) throws Exception {
        String discipline = subjectDir.getParent().getFileName().toString();
        String subject = subjectDir.getFileName().toString();

        // 1. Ler skills.yml
        Path skillsYml = subjectDir.resolve("skills.yml");
        ContentPack pack = loadSkillsYml(skillsYml);

        // 2. Validar skills
        Validator.ValidationResult result = validator.validate(pack);
        if (!result.valid()) {
            throw new IllegalStateException("Validacao falhou para " + subjectDir + ": " + result.errors());
        }
        System.out.println("Validacao OK para " + subjectDir + " (" + pack.getSkills().size() + " skills)");

        Set<String> knownSkillIds = pack.getSkills().stream()
                .map(SkillDef::getId)
                .collect(Collectors.toSet());

        // 3. Mapear code -> UUID (gerar UUID deterministico a partir do code)
        Map<String, UUID> skillUuidMap = new HashMap<>();
        for (SkillDef s : pack.getSkills()) {
            skillUuidMap.put(s.getId(), uuidFromString(s.getId()));
        }

        // 4. Criar/atualizar content_node para o subject
        UUID contentNodeId = upsertContentNode(conn, null, "subject",
                pack.getTitle(), subject, discipline, 0);

        // 5. Inserir/atualizar skills e prerequisites
        for (SkillDef s : pack.getSkills()) {
            UUID skillId = skillUuidMap.get(s.getId());
            upsertSkill(conn, skillId, contentNodeId, s.getId(), s.getName(),
                    s.getDescription(), s.getOrderIndex());

            // prerequisites
            if (s.getPrerequisites() != null) {
                for (String prereqId : s.getPrerequisites()) {
                    UUID prereqUuid = skillUuidMap.get(prereqId);
                    upsertSkillPrerequisite(conn, skillId, prereqUuid);
                }
            }
        }

        // 6. Inserir/atualizar lessons
        Path lessonsDir = subjectDir.resolve("lessons");
        if (Files.isDirectory(lessonsDir)) {
            List<Path> lessonFiles = Files.list(lessonsDir)
                    .filter(p -> p.toString().endsWith(".md"))
                    .sorted()
                    .collect(Collectors.toList());
            int index = 0;
            for (Path lessonFile : lessonFiles) {
                index++;
                String title = deriveTitleFromFileName(lessonFile.getFileName().toString());
                String markdown = Files.readString(lessonFile);
                // Associar a primeira skill (ou poderia ser mais flexível)
                UUID skillId = skillUuidMap.get(pack.getSkills().get(0).getId());
                upsertLesson(conn, skillId, title, markdown, index);
            }
        }

        // 7. Ler e importar questoes
        Path questionsYml = subjectDir.resolve("questions").resolve("questoes.yml");
        if (Files.isRegularFile(questionsYml)) {
            List<QuestionDef> questions = loadQuestionsYml(questionsYml);
            for (QuestionDef q : questions) {
                validator.validateQuestion(q, knownSkillIds, new ArrayList<>());
                upsertQuestion(conn, q, skillUuidMap);
            }
            System.out.println("  Questoes importadas: " + questions.size());
        }
    }

    /* ---------- YAML loaders ---------- */

    private ContentPack loadSkillsYml(Path path) throws IOException {
        Yaml yaml = new Yaml();
        try (InputStream is = Files.newInputStream(path)) {
            Map<String, Object> raw = yaml.load(is);
            ContentPack pack = new ContentPack();
            pack.setDiscipline((String) raw.get("discipline"));
            pack.setSubject((String) raw.get("subject"));
            pack.setTitle((String) raw.get("title"));
            pack.setDescription((String) raw.get("description"));

            List<Map<String, Object>> skillsRaw = (List<Map<String, Object>>) raw.get("skills");
            List<SkillDef> skills = new ArrayList<>();
            for (Map<String, Object> sr : skillsRaw) {
                SkillDef s = new SkillDef();
                s.setId((String) sr.get("id"));
                s.setName((String) sr.get("name"));
                s.setDescription((String) sr.get("description"));
                s.setOrderIndex(((Number) sr.get("order_index")).intValue());
                Object prereqRaw = sr.get("prerequisites");
                if (prereqRaw != null) {
                    s.setPrerequisites((List<String>) prereqRaw);
                }
                skills.add(s);
            }
            pack.setSkills(skills);
            return pack;
        }
    }

    @SuppressWarnings("unchecked")
    private List<QuestionDef> loadQuestionsYml(Path path) throws IOException {
        Yaml yaml = new Yaml();
        try (InputStream is = Files.newInputStream(path)) {
            Map<String, Object> raw = yaml.load(is);
            List<Map<String, Object>> list = (List<Map<String, Object>>) raw.get("questions");
            List<QuestionDef> questions = new ArrayList<>();
            for (Map<String, Object> qr : list) {
                QuestionDef q = new QuestionDef();
                q.setId((String) qr.get("id"));
                q.setType((String) qr.get("type"));
                q.setDifficulty((String) qr.get("difficulty"));
                Object skillsRaw = qr.get("skills");
                if (skillsRaw != null) {
                    q.setSkills((List<String>) skillsRaw);
                }
                q.setStatement((String) qr.get("statement"));

                Object optsRaw = qr.get("options");
                if (optsRaw != null) {
                    List<Map<String, String>> opts = (List<Map<String, String>>) optsRaw;
                    List<OptionDef> optionList = new ArrayList<>();
                    for (Map<String, String> o : opts) {
                        OptionDef od = new OptionDef();
                        od.setId(o.get("id"));
                        od.setText(o.get("text"));
                        od.setCommonError(o.get("common_error"));
                        optionList.add(od);
                    }
                    q.setOptions(optionList);
                }

                q.setAnswer(qr.get("answer"));
                q.setExplanation((String) qr.get("explanation"));
                questions.add(q);
            }
            return questions;
        }
    }

    /* ---------- JDBC upserts ---------- */

    private UUID upsertContentNode(Connection conn, UUID parentId, String type, String title,
                                   String slug, String discipline, int orderIndex) throws SQLException {
        UUID id = uuidFromString(discipline + "::" + slug);
        String sql = """
            INSERT INTO content_node (id, parent_id, type, title, slug, discipline, order_index)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT (id) DO UPDATE SET
                parent_id = EXCLUDED.parent_id,
                type = EXCLUDED.type,
                title = EXCLUDED.title,
                slug = EXCLUDED.slug,
                discipline = EXCLUDED.discipline,
                order_index = EXCLUDED.order_index
            """;
        try (PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setObject(1, id);
            ps.setObject(2, parentId);
            ps.setString(3, type);
            ps.setString(4, title);
            ps.setString(5, slug);
            ps.setString(6, discipline);
            ps.setInt(7, orderIndex);
            ps.executeUpdate();
        }
        return id;
    }

    private void upsertSkill(Connection conn, UUID skillId, UUID contentNodeId, String code,
                             String name, String description, int orderIndex) throws SQLException {
        String sql = """
            INSERT INTO skill (id, content_node_id, code, name, description, order_index)
            VALUES (?, ?, ?, ?, ?, ?)
            ON CONFLICT (code) DO UPDATE SET
                content_node_id = EXCLUDED.content_node_id,
                name = EXCLUDED.name,
                description = EXCLUDED.description,
                order_index = EXCLUDED.order_index
            """;
        try (PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setObject(1, skillId);
            ps.setObject(2, contentNodeId);
            ps.setString(3, code);
            ps.setString(4, name);
            ps.setString(5, description);
            ps.setInt(6, orderIndex);
            ps.executeUpdate();
        }
    }

    private void upsertSkillPrerequisite(Connection conn, UUID skillId, UUID prerequisiteSkillId)
            throws SQLException {
        String sql = """
            INSERT INTO skill_prerequisite (skill_id, prerequisite_skill_id)
            VALUES (?, ?)
            ON CONFLICT (skill_id, prerequisite_skill_id) DO NOTHING
            """;
        try (PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setObject(1, skillId);
            ps.setObject(2, prerequisiteSkillId);
            ps.executeUpdate();
        }
    }

    private void upsertLesson(Connection conn, UUID skillId, String title, String contentMarkdown, int orderIndex)
            throws SQLException {
        UUID id = uuidFromString("lesson::" + skillId + "::" + title);
        String sql = """
            INSERT INTO lesson (id, skill_id, title, content_markdown, order_index)
            VALUES (?, ?, ?, ?, ?)
            ON CONFLICT (id) DO UPDATE SET
                title = EXCLUDED.title,
                content_markdown = EXCLUDED.content_markdown,
                order_index = EXCLUDED.order_index
            """;
        try (PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setObject(1, id);
            ps.setObject(2, skillId);
            ps.setString(3, title);
            ps.setString(4, contentMarkdown);
            ps.setInt(5, orderIndex);
            ps.executeUpdate();
        }
    }

    @SuppressWarnings("unchecked")
    private void upsertQuestion(Connection conn, QuestionDef q, Map<String, UUID> skillUuidMap)
            throws Exception {
        UUID questionId = uuidFromString("question::" + q.getId());
        UUID primarySkillId = skillUuidMap.get(q.getSkills().get(0));

        String sql = """
            INSERT INTO question (id, skill_id, type, difficulty, slug)
            VALUES (?, ?, ?, ?, ?)
            ON CONFLICT (id) DO UPDATE SET
                type = EXCLUDED.type,
                difficulty = EXCLUDED.difficulty,
                slug = EXCLUDED.slug
            """;
        try (PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setObject(1, questionId);
            ps.setObject(2, primarySkillId);
            ps.setString(3, q.getType());
            ps.setString(4, q.getDifficulty());
            ps.setString(5, q.getId());
            ps.executeUpdate();
        }

        // question_skill (todas as skills vinculadas)
        for (String skillCode : q.getSkills()) {
            UUID skillId = skillUuidMap.get(skillCode);
            if (skillId == null) continue;
            String qsSql = """
                INSERT INTO question_skill (question_id, skill_id)
                VALUES (?, ?)
                ON CONFLICT (question_id, skill_id) DO NOTHING
                """;
            try (PreparedStatement ps = conn.prepareStatement(qsSql)) {
                ps.setObject(1, questionId);
                ps.setObject(2, skillId);
                ps.executeUpdate();
            }
        }

        // question_version (versao 1, current)
        String answerJson = objectMapper.writeValueAsString(q.getAnswer());
        UUID versionId = uuidFromString("question_version::" + q.getId() + "::1");
        String qvSql = """
            INSERT INTO question_version (id, question_id, version_number, statement_md, answer_json, explanation_md, created_at, is_current)
            VALUES (?, ?, 1, ?, ?::jsonb, ?, CURRENT_TIMESTAMP, TRUE)
            ON CONFLICT (question_id, version_number) DO UPDATE SET
                statement_md = EXCLUDED.statement_md,
                answer_json = EXCLUDED.answer_json,
                explanation_md = EXCLUDED.explanation_md,
                created_at = CURRENT_TIMESTAMP,
                is_current = TRUE
            """;
        try (PreparedStatement ps = conn.prepareStatement(qvSql)) {
            ps.setObject(1, versionId);
            ps.setObject(2, questionId);
            ps.setString(3, q.getStatement());
            ps.setString(4, answerJson);
            ps.setString(5, q.getExplanation());
            ps.executeUpdate();
        }

        // question_options (para multiple_choice)
        if ("multiple_choice".equalsIgnoreCase(q.getType()) && q.getOptions() != null) {
            // Desativar versoes anteriores como nao-current (apenas esta versao)
            String setNotCurrent = "UPDATE question_version SET is_current = FALSE WHERE question_id = ? AND id <> ?";
            try (PreparedStatement ps = conn.prepareStatement(setNotCurrent)) {
                ps.setObject(1, questionId);
                ps.setObject(2, versionId);
                ps.executeUpdate();
            }

            int optIdx = 0;
            for (var opt : q.getOptions()) {
                optIdx++;
                UUID optId = uuidFromString("question_option::" + q.getId() + "::" + opt.getId());
                String qoSql = """
                    INSERT INTO question_option (id, question_version_id, option_id, text_md, is_correct, common_error)
                    VALUES (?, ?, ?, ?, ?, ?)
                    ON CONFLICT (question_version_id, option_id) DO UPDATE SET
                        text_md = EXCLUDED.text_md,
                        is_correct = EXCLUDED.is_correct,
                        common_error = EXCLUDED.common_error
                    """;
                try (PreparedStatement ps = conn.prepareStatement(qoSql)) {
                    ps.setObject(1, optId);
                    ps.setObject(2, versionId);
                    ps.setString(3, opt.getId());
                    ps.setString(4, opt.getText());
                    // O gabarito correto eh o option_id igual ao answer
                    boolean isCorrect = q.getAnswer() != null && q.getAnswer().toString().equals(opt.getId());
                    ps.setBoolean(5, isCorrect);
                    ps.setString(6, opt.getCommonError());
                    ps.executeUpdate();
                }
            }
        }
    }

    /* ---------- utils ---------- */

    private UUID uuidFromString(String input) {
        return UUID.nameUUIDFromBytes(input.getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }

    private String deriveTitleFromFileName(String fileName) {
        // remove prefixo numerico e extensao, substitui hifen por espaco, capitaliza
        String name = fileName;
        if (name.endsWith(".md")) name = name.substring(0, name.length() - 3);
        // remove numeros e hifen inicial (ex.: 01-adicao-um-digito)
        name = name.replaceAll("^\\d+[-_]", "");
        String[] parts = name.split("[-_]");
        StringBuilder sb = new StringBuilder();
        for (String p : parts) {
            if (!p.isEmpty()) {
                sb.append(Character.toUpperCase(p.charAt(0)))
                  .append(p.substring(1))
                  .append(" ");
            }
        }
        return sb.toString().trim();
    }
}