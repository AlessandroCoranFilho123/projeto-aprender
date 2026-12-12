package com.aprender.contentimporter;

import com.aprender.contentimporter.model.ContentPack;
import com.aprender.contentimporter.model.OptionDef;
import com.aprender.contentimporter.model.QuestionDef;
import com.aprender.contentimporter.model.SkillDef;
import com.aprender.contentimporter.validator.Validator;
import tools.jackson.databind.ObjectMapper;

import java.io.*;
import java.nio.file.*;
import java.sql.*;
import java.util.*;
import java.util.UUID;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

public class ContentImporter {

    private static final Pattern FRONT_MATTER = Pattern.compile("\\A---\\s*\\n(.*?)\\n---\\s*\\n", Pattern.DOTALL);

    // Precedencia: -Dcontent.root, depois CONTENT_ROOT (compose), depois ./content.
    private static final String CONTENT_ROOT = System.getProperty(
            "content.root", System.getenv().getOrDefault("CONTENT_ROOT", "content"));
    private static final String JDBC_URL = DatabaseSettings.url();
    private static final String JDBC_USER = DatabaseSettings.user();
    private static final String JDBC_PASS = DatabaseSettings.password();

    private final ObjectMapper objectMapper = new ObjectMapper();
    private final Validator validator = new Validator();

    public static void main(String[] args) throws Exception {
        ContentImporter importer = new ContentImporter();
        if (Arrays.asList(args).contains("--validate-only")) {
            importer.validateContent();
            return;
        }
        importer.run();
    }

    public void run() throws Exception {
        Path contentRoot = contentRoot();
        List<Path> subjectDirs = discoverSubjectDirs(contentRoot);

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

    /**
     * Valida o pacote de conteudo em disco sem tocar no banco. Usado pela CI
     * para impedir que conteudo invalido seja mesclado.
     */
    public void validateContent() throws Exception {
        Path contentRoot = contentRoot();
        List<Path> subjectDirs = discoverSubjectDirs(contentRoot);
        if (subjectDirs.isEmpty()) {
            throw new IllegalStateException(
                    "Nenhum skills.yml encontrado em " + contentRoot.toAbsolutePath());
        }
        for (Path subjectDir : subjectDirs) {
            validateSubject(subjectDir);
        }
        System.out.println("Validacao de conteudo OK: " + subjectDirs.size()
                + " pacote(s) em " + contentRoot.toAbsolutePath());
    }

    private Path contentRoot() {
        Path contentRoot = Paths.get(CONTENT_ROOT);
        if (!Files.isDirectory(contentRoot)) {
            throw new IllegalStateException("Diretorio de conteudo nao encontrado: " + contentRoot.toAbsolutePath());
        }
        return contentRoot;
    }

    private List<Path> discoverSubjectDirs(Path contentRoot) throws IOException {
        try (var stream = Files.walk(contentRoot)) {
            return stream
                    .filter(Files::isDirectory)
                    .filter(p -> Files.isRegularFile(p.resolve("skills.yml")))
                    .sorted()
                    .collect(Collectors.toList());
        }
    }

    private void validateSubject(Path subjectDir) throws IOException {
        ContentPack pack = loadSkillsYml(subjectDir.resolve("skills.yml"));
        Validator.ValidationResult result = validator.validate(pack);
        if (!result.valid()) {
            throw new IllegalStateException(
                    "Validacao falhou para " + subjectDir + ": " + result.errors());
        }

        Set<String> knownSkillIds = pack.getSkills().stream()
                .map(SkillDef::getId)
                .collect(Collectors.toSet());

        Path lessonsDir = subjectDir.resolve("lessons");
        if (Files.isDirectory(lessonsDir)) {
            try (var lessonStream = Files.list(lessonsDir)) {
                for (Path lessonFile : lessonStream
                        .filter(p -> p.toString().endsWith(".md"))
                        .sorted()
                        .collect(Collectors.toList())) {
                    LessonSource source = readLesson(lessonFile, pack);
                    if (source.skillCode() != null && !knownSkillIds.contains(source.skillCode())) {
                        throw new IllegalStateException(
                                "Licao " + lessonFile + " referencia skill desconhecida: "
                                        + source.skillCode());
                    }
                }
            }
        }

        Path questionsYml = subjectDir.resolve("questions").resolve("questoes.yml");
        if (Files.isRegularFile(questionsYml)) {
            for (QuestionDef q : loadQuestionsYml(questionsYml)) {
                List<String> errors = new ArrayList<>();
                validator.validateQuestion(q, knownSkillIds, errors);
                if (!errors.isEmpty()) {
                    throw new IllegalStateException(
                            "Validacao de questao falhou para " + q.getId() + ": " + errors);
                }
            }
        }

        System.out.println("Validacao OK para " + subjectDir + " (" + pack.getSkills().size() + " skills)");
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
                pack.getTitle(), subject, discipline, pack.getOrderIndex());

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
                LessonSource source = readLesson(lessonFile, pack);
                UUID skillId = resolveLessonSkill(source.skillCode(), pack, skillUuidMap, index);
                if (skillId == null) {
                    System.err.println("  [AVISO] Licao sem skill associada, ignorada: " + lessonFile);
                    continue;
                }
                upsertLesson(conn, skillId, source.title(), source.body(), index);
            }
        }

        // 7. Ler e importar questoes
        Path questionsYml = subjectDir.resolve("questions").resolve("questoes.yml");
        if (Files.isRegularFile(questionsYml)) {
            List<QuestionDef> questions = loadQuestionsYml(questionsYml);
            for (QuestionDef q : questions) {
                List<String> questionErrors = new ArrayList<>();
                validator.validateQuestion(q, knownSkillIds, questionErrors);
                if (!questionErrors.isEmpty()) {
                    throw new IllegalStateException("Validacao de questao falhou para "
                            + q.getId() + ": " + questionErrors);
                }
                upsertQuestion(conn, q, skillUuidMap);
            }
            System.out.println("  Questoes importadas: " + questions.size());
        }
    }

    /* ---------- YAML loaders ---------- */

    private ContentPack loadSkillsYml(Path path) throws IOException {
        Map<String, Object> raw = YamlLoader.loadMap(path);
        ContentPack pack = new ContentPack();
        pack.setDiscipline((String) raw.get("discipline"));
        pack.setSubject((String) raw.get("subject"));
        pack.setTitle((String) raw.get("title"));
        pack.setDescription((String) raw.get("description"));
        Object orderRaw = raw.get("order_index");
        if (orderRaw instanceof Number number) {
            pack.setOrderIndex(number.intValue());
        }

        if (!(raw.get("skills") instanceof List<?> skillsList)) {
            throw new IllegalArgumentException(
                    "Campo 'skills' ausente ou invalido em " + path);
        }
        List<SkillDef> skills = new ArrayList<>();
        for (Object item : skillsList) {
            Map<String, Object> sr = asStringKeyedMap(item, path);
            SkillDef s = new SkillDef();
            s.setId((String) sr.get("id"));
            s.setName((String) sr.get("name"));
            s.setDescription((String) sr.get("description"));
            Object skillOrder = sr.get("order_index");
            if (!(skillOrder instanceof Number number)) {
                throw new IllegalArgumentException(
                        "Skill sem 'order_index' numerico em " + path + ": " + sr.get("id"));
            }
            s.setOrderIndex(number.intValue());
            Object prereqRaw = sr.get("prerequisites");
            if (prereqRaw != null) {
                s.setPrerequisites(asStringList(prereqRaw, path));
            }
            skills.add(s);
        }
        pack.setSkills(skills);
        return pack;
    }

    @SuppressWarnings("unchecked")
    private List<QuestionDef> loadQuestionsYml(Path path) throws IOException {
        Map<String, Object> raw = YamlLoader.loadMap(path);
        if (!(raw.get("questions") instanceof List<?> list)) {
            throw new IllegalArgumentException(
                    "Campo 'questions' ausente ou invalido em " + path);
        }
        List<QuestionDef> questions = new ArrayList<>();
        for (Object item : list) {
            Map<String, Object> qr = asStringKeyedMap(item, path);
            QuestionDef q = new QuestionDef();
            q.setId((String) qr.get("id"));
            q.setType((String) qr.get("type"));
            q.setDifficulty((String) qr.get("difficulty"));
            Object skillsRaw = qr.get("skills");
            if (skillsRaw != null) {
                q.setSkills(asStringList(skillsRaw, path));
            }
            q.setStatement((String) qr.get("statement"));

            Object optsRaw = qr.get("options");
            if (optsRaw != null) {
                if (!(optsRaw instanceof List<?> optsList)) {
                    throw new IllegalArgumentException(
                            "Campo 'options' invalido na questao " + q.getId() + " em " + path);
                }
                List<OptionDef> optionList = new ArrayList<>();
                for (Object optionItem : optsList) {
                    Map<String, Object> o = asStringKeyedMap(optionItem, path);
                    OptionDef od = new OptionDef();
                    od.setId((String) o.get("id"));
                    od.setText((String) o.get("text"));
                    od.setCommonError((String) o.get("common_error"));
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

    private static Map<String, Object> asStringKeyedMap(Object value, Path path) {
        if (!(value instanceof Map<?, ?> map)) {
            throw new IllegalArgumentException(
                    "Esperado objeto YAML em " + path + ", encontrado: " + value);
        }
        Map<String, Object> result = new LinkedHashMap<>();
        for (Map.Entry<?, ?> entry : map.entrySet()) {
            if (!(entry.getKey() instanceof String key)) {
                throw new IllegalArgumentException(
                        "Chave YAML nao textual em " + path + ": " + entry.getKey());
            }
            result.put(key, entry.getValue());
        }
        return result;
    }

    private static List<String> asStringList(Object value, Path path) {
        if (!(value instanceof List<?> list)) {
            throw new IllegalArgumentException(
                    "Esperada lista YAML em " + path + ", encontrado: " + value);
        }
        List<String> result = new ArrayList<>();
        for (Object item : list) {
            if (!(item instanceof String text)) {
                throw new IllegalArgumentException(
                        "Esperado texto na lista YAML em " + path + ", encontrado: " + item);
            }
            result.add(text);
        }
        return result;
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

    private LessonSource readLesson(Path lessonFile, ContentPack pack) throws IOException {
        String raw = Files.readString(lessonFile).replace("\uFEFF", "").replace("\r\n", "\n");
        String title = deriveTitleFromFileName(lessonFile.getFileName().toString());
        String skillCode = null;

        Matcher matcher = FRONT_MATTER.matcher(raw);
        if (matcher.find()) {
            for (String line : matcher.group(1).split("\n")) {
                int colon = line.indexOf(':');
                if (colon < 0) continue;
                String key = line.substring(0, colon).trim();
                String value = line.substring(colon + 1).trim();
                if (value.length() >= 2
                        && ((value.startsWith("\"") && value.endsWith("\""))
                        || (value.startsWith("'") && value.endsWith("'")))) {
                    value = value.substring(1, value.length() - 1);
                }
                value = value.replace("\\\"", "\"").replace("\\\\", "\\");
                if (key.equals("title") && !value.isBlank()) title = value;
                if (key.equals("skill") && !value.isBlank()) skillCode = value;
            }
            raw = raw.substring(matcher.end());
        }

        if (skillCode == null) {
            for (SkillDef skill : pack.getSkills()) {
                if (lessonFile.getFileName().toString().contains(skill.getId())) {
                    skillCode = skill.getId();
                    break;
                }
            }
        }

        return new LessonSource(title, skillCode, raw.stripLeading());
    }

    private UUID resolveLessonSkill(String skillCode, ContentPack pack,
                                    Map<String, UUID> skillUuidMap, int lessonIndex) {
        if (skillCode != null) {
            UUID id = skillUuidMap.get(skillCode);
            if (id != null) return id;
        }

        List<SkillDef> sorted = pack.getSkills().stream()
                .sorted(Comparator.comparingInt(SkillDef::getOrderIndex))
                .collect(Collectors.toList());
        if (lessonIndex - 1 < sorted.size()) {
            return skillUuidMap.get(sorted.get(lessonIndex - 1).getId());
        }
        return null;
    }

    private record LessonSource(String title, String skillCode, String body) {}

    private void upsertLesson(Connection conn, UUID skillId, String title, String contentMarkdown, int orderIndex)
            throws SQLException {
        UUID id = uuidFromString("lesson::" + skillId);
        String sql = """
            INSERT INTO lesson (id, skill_id, title, content_markdown, order_index)
            VALUES (?, ?, ?, ?, ?)
            ON CONFLICT (id) DO UPDATE SET
                skill_id = EXCLUDED.skill_id,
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
        // O modelo atual expõe uma lição por skill; remove versões antigas com título no ID.
        try (PreparedStatement ps = conn.prepareStatement(
                "DELETE FROM lesson WHERE skill_id = ? AND id <> ?")) {
            ps.setObject(1, skillId);
            ps.setObject(2, id);
            ps.executeUpdate();
        }
    }

    @SuppressWarnings("unchecked")
    private void upsertQuestion(Connection conn, QuestionDef q, Map<String, UUID> skillUuidMap)
            throws Exception {
        UUID questionId = uuidFromString("question::" + q.getId());
        UUID primarySkillId = skillUuidMap.get(q.getSkills().get(0));

        String sql = """
            INSERT INTO question (id, primary_skill_id, type, difficulty, slug)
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