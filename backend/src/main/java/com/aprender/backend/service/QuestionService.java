package com.aprender.backend.service;

import com.aprender.backend.domain.Question;
import com.aprender.backend.domain.QuestionOption;
import com.aprender.backend.domain.QuestionVersion;
import com.aprender.backend.dto.Difficulty;
import com.aprender.backend.dto.PracticeSessionDTO;
import com.aprender.backend.dto.QuestionAttemptResponse;
import com.aprender.backend.dto.QuestionDTO;
import com.aprender.backend.dto.QuestionOptionDTO;
import com.aprender.backend.dto.QuestionType;
import com.aprender.backend.repository.QuestionOptionRepository;
import com.aprender.backend.repository.QuestionRepository;
import com.aprender.backend.repository.QuestionSkillRepository;
import com.aprender.backend.repository.QuestionVersionRepository;
import com.aprender.backend.repository.SkillRepository;
import com.aprender.backend.web.ApiException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class QuestionService {

    private static final int DEFAULT_LIMIT = 10;
    private static final int MAX_LIMIT = 50;
    private static final int MAX_ANSWER_LENGTH = 200;

    private final QuestionRepository questionRepository;
    private final QuestionVersionRepository questionVersionRepository;
    private final QuestionOptionRepository questionOptionRepository;
    private final QuestionSkillRepository questionSkillRepository;
    private final SkillRepository skillRepository;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public QuestionService(QuestionRepository questionRepository,
                           QuestionVersionRepository questionVersionRepository,
                           QuestionOptionRepository questionOptionRepository,
                           QuestionSkillRepository questionSkillRepository,
                           SkillRepository skillRepository) {
        this.questionRepository = questionRepository;
        this.questionVersionRepository = questionVersionRepository;
        this.questionOptionRepository = questionOptionRepository;
        this.questionSkillRepository = questionSkillRepository;
        this.skillRepository = skillRepository;
    }

    /**
     * Sessão de prática amostrada no servidor (ADR-0019). Nunca devolve mais
     * que {@code limit} questões nem expõe gabarito.
     */
    public PracticeSessionDTO practiceSession(UUID skillId, String difficultyRaw, String limitRaw) {
        int limit = parseLimit(limitRaw);
        Difficulty difficulty = parseDifficulty(difficultyRaw);
        if (!skillRepository.existsById(skillId)) {
            throw ApiException.skillNotFound();
        }

        long availableCount = difficulty == null
                ? questionRepository.countBySkill(skillId)
                : questionRepository.countBySkillAndDifficulty(skillId, difficulty.name());
        List<Question> questions = difficulty == null
                ? questionRepository.findRandomSample(skillId, limit)
                : questionRepository.findRandomSampleByDifficulty(skillId, difficulty.name(), limit);

        return new PracticeSessionDTO(skillId, limit, availableCount, toDtos(questions));
    }

    /**
     * Corrige exatamente a versão exibida (ADR-0012). A autorização usa
     * {@code question_skill}, não a skill primária (ADR-0013).
     */
    @Transactional
    public QuestionAttemptResponse attempt(UUID skillId, UUID questionId,
                                           String answer, UUID questionVersionId) {
        validateAnswer(answer);
        if (questionVersionId == null) {
            throw ApiException.questionVersionRequired();
        }
        Question question = questionRepository.findById(questionId)
                .orElseThrow(ApiException::questionNotFound);
        if (!questionSkillRepository.existsByQuestionIdAndSkillId(questionId, skillId)) {
            throw ApiException.questionNotFound();
        }
        QuestionVersion version = questionVersionRepository.findById(questionVersionId)
                .orElseThrow(ApiException::questionVersionMismatch);
        if (!questionId.equals(version.getQuestionId())) {
            throw ApiException.questionVersionMismatch();
        }

        QuestionType type = parseType(question.getType());
        boolean correct;
        String correctAnswer;
        switch (type) {
            case multiple_choice -> {
                QuestionOption correctOpt = questionOptionRepository
                        .findByQuestionVersionId(version.getId()).stream()
                        .filter(option -> Boolean.TRUE.equals(option.getIsCorrect()))
                        .findFirst()
                        .orElseThrow(ApiException::internalError);
                correctAnswer = correctOpt.getOptionId();
                correct = correctAnswer.equals(answer);
            }
            case true_false -> {
                correctAnswer = extractBoolean(version.getAnswerJson());
                correct = correctAnswer.equalsIgnoreCase(answer.trim());
            }
            case numeric -> {
                correctAnswer = extractNumeric(version.getAnswerJson());
                correct = numericEquals(answer, correctAnswer);
            }
            default -> throw ApiException.internalError();
        }

        return new QuestionAttemptResponse(
                correct,
                version.getExplanationMd(),
                correctAnswer,
                version.getId(),
                version.getVersionNumber());
    }

    /* ---------- DTOs em lote (sem N+1) ---------- */

    private List<QuestionDTO> toDtos(List<Question> questions) {
        if (questions.isEmpty()) {
            return List.of();
        }
        List<UUID> questionIds = questions.stream().map(Question::getId)
                .collect(Collectors.toList());
        Map<UUID, QuestionVersion> currentByQuestion = questionVersionRepository
                .findByQuestionIdInAndIsCurrentTrue(questionIds).stream()
                .collect(Collectors.toMap(QuestionVersion::getQuestionId, version -> version));
        if (currentByQuestion.size() != questionIds.size()) {
            throw ApiException.internalError();
        }

        List<UUID> versionIds = currentByQuestion.values().stream()
                .map(QuestionVersion::getId).collect(Collectors.toList());
        Map<UUID, List<QuestionOption>> optionsByVersion =
                questionOptionRepository.findByQuestionVersionIdIn(versionIds).stream()
                        .collect(Collectors.groupingBy(QuestionOption::getQuestionVersionId));

        List<QuestionDTO> result = new ArrayList<>(questions.size());
        for (Question question : questions) {
            QuestionVersion version = currentByQuestion.get(question.getId());
            if (version == null) {
                throw ApiException.internalError();
            }
            QuestionType type = parseType(question.getType());
            Difficulty difficulty = Difficulty.parse(question.getDifficulty())
                    .orElseThrow(ApiException::internalError);
            List<QuestionOptionDTO> options = type == QuestionType.multiple_choice
                    ? optionsByVersion.getOrDefault(version.getId(), List.of()).stream()
                            .map(option -> new QuestionOptionDTO(
                                    option.getOptionId(), option.getTextMd()))
                            .collect(Collectors.toList())
                    : List.of();
            result.add(new QuestionDTO(
                    question.getId(),
                    version.getId(),
                    version.getVersionNumber(),
                    type,
                    difficulty,
                    question.getSlug(),
                    version.getStatementMd(),
                    options));
        }
        return result;
    }

    /* ---------- validação de entrada ---------- */

    private int parseLimit(String raw) {
        if (raw == null || raw.isBlank()) {
            return DEFAULT_LIMIT;
        }
        try {
            int limit = Integer.parseInt(raw.trim());
            if (limit < 1 || limit > MAX_LIMIT) {
                throw ApiException.invalidLimit(raw);
            }
            return limit;
        } catch (NumberFormatException e) {
            throw ApiException.invalidLimit(raw);
        }
    }

    private Difficulty parseDifficulty(String raw) {
        if (raw == null || raw.isBlank()) {
            return null;
        }
        return Difficulty.parse(raw).orElseThrow(() -> ApiException.unknownDifficulty(raw));
    }

    private QuestionType parseType(String raw) {
        try {
            return QuestionType.valueOf(raw);
        } catch (IllegalArgumentException | NullPointerException e) {
            throw ApiException.internalError();
        }
    }

    private void validateAnswer(String answer) {
        if (answer == null || answer.isBlank() || answer.length() > MAX_ANSWER_LENGTH) {
            throw ApiException.invalidAnswer(
                    "A resposta deve ter entre 1 e " + MAX_ANSWER_LENGTH + " caracteres.");
        }
    }

    /* ---------- correção numérica ---------- */

    private String extractBoolean(String answerJson) {
        JsonNode root = readAnswerJson(answerJson);
        JsonNode value = root.isObject() ? root.get("value") : root;
        if (value == null || !(value.isBoolean() || value.isTextual())) {
            throw ApiException.internalError();
        }
        if (value.isBoolean()) {
            return value.booleanValue() ? "true" : "false";
        }
        String raw = value.asString().trim().toLowerCase(java.util.Locale.ROOT);
        if (!raw.equals("true") && !raw.equals("false")) {
            throw ApiException.internalError();
        }
        return raw;
    }

    private String extractNumeric(String answerJson) {
        JsonNode root = readAnswerJson(answerJson);
        JsonNode value = root.isObject() ? root.get("value") : root;
        if (value == null || !(value.isNumber() || value.isTextual())) {
            throw ApiException.internalError();
        }
        return value.asString();
    }

    private JsonNode readAnswerJson(String answerJson) {
        if (answerJson == null || answerJson.isBlank()) {
            throw ApiException.internalError();
        }
        try {
            return objectMapper.readTree(answerJson);
        } catch (Exception e) {
            throw ApiException.internalError();
        }
    }

    private boolean numericEquals(String userAnswer, String expected) {
        if (userAnswer == null || expected == null) return false;
        String u = userAnswer.trim().replace(',', '.');
        String e = expected.trim().replace(',', '.');

        if (u.equals(e)) return true;

        // Aceita fração não simplificada: ex. "2/4" == "1/2"
        if (u.contains("/") && e.contains("/")) {
            return fractionEquals(u, e);
        }
        if (u.contains("/")) {
            return fractionEqualsDecimal(u, e);
        }
        if (e.contains("/")) {
            return fractionEqualsDecimal(e, u);
        }

        try {
            double du = Double.parseDouble(u);
            double de = Double.parseDouble(e);
            return Math.abs(du - de) < 1e-9;
        } catch (NumberFormatException ex) {
            return false;
        }
    }

    private boolean fractionEquals(String f1, String f2) {
        try {
            String[] p1 = f1.split("/");
            String[] p2 = f2.split("/");
            double v1 = Double.parseDouble(p1[0].trim()) / Double.parseDouble(p1[1].trim());
            double v2 = Double.parseDouble(p2[0].trim()) / Double.parseDouble(p2[1].trim());
            return Math.abs(v1 - v2) < 1e-9;
        } catch (Exception ex) {
            return false;
        }
    }

    private boolean fractionEqualsDecimal(String fraction, String decimal) {
        try {
            String[] p = fraction.split("/");
            double v = Double.parseDouble(p[0].trim()) / Double.parseDouble(p[1].trim());
            double d = Double.parseDouble(decimal);
            return Math.abs(v - d) < 1e-9;
        } catch (Exception ex) {
            return false;
        }
    }
}
