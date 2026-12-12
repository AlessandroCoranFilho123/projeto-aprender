package com.aprender.backend.service;

import com.aprender.backend.domain.Question;
import com.aprender.backend.domain.QuestionOption;
import com.aprender.backend.domain.QuestionVersion;
import com.aprender.backend.dto.QuestionAttemptResponse;
import com.aprender.backend.dto.QuestionDTO;
import com.aprender.backend.dto.QuestionOptionDTO;
import com.aprender.backend.repository.QuestionOptionRepository;
import com.aprender.backend.repository.QuestionRepository;
import com.aprender.backend.repository.QuestionVersionRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class QuestionService {

    private static final Set<String> SUPPORTED_DIFFICULTIES =
            Set.of("easy", "medium", "hard");

    private final QuestionRepository questionRepository;
    private final QuestionVersionRepository questionVersionRepository;
    private final QuestionOptionRepository questionOptionRepository;

    public QuestionService(QuestionRepository questionRepository,
                           QuestionVersionRepository questionVersionRepository,
                           QuestionOptionRepository questionOptionRepository) {
        this.questionRepository = questionRepository;
        this.questionVersionRepository = questionVersionRepository;
        this.questionOptionRepository = questionOptionRepository;
    }

    public List<QuestionDTO> listQuestionsBySkill(UUID skillId, String difficulty) {
        List<Question> questions;
        if (difficulty == null || difficulty.isBlank()) {
            questions = questionRepository.findByPrimarySkillId(skillId);
        } else {
            String normalized = difficulty.trim().toLowerCase(Locale.ROOT);
            if (!SUPPORTED_DIFFICULTIES.contains(normalized)) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST, "Dificuldade invalida");
            }
            questions = questionRepository.findByPrimarySkillIdAndDifficulty(skillId, normalized);
        }
        return questions.stream().map(this::toDto).collect(Collectors.toList());
    }

    private QuestionDTO toDto(Question question) {
        // Pega a versão atual
        QuestionVersion current = questionVersionRepository
                .findByQuestionIdAndIsCurrentTrue(question.getId());
        if (current == null) {
            throw new IllegalArgumentException(
                    "Nenhuma versão corrente para a questão: " + question.getId());
        }

        List<QuestionOptionDTO> options = questionOptionRepository
                .findByQuestionVersionId(current.getId()).stream()
                .map(opt -> new QuestionOptionDTO(opt.getOptionId(), opt.getTextMd()))
                .collect(Collectors.toList());

        return new QuestionDTO(
                question.getId(),
                question.getType(),
                question.getDifficulty(),
                question.getSlug(),
                current.getStatementMd(),
                options
        );
    }

    @Transactional
    public QuestionAttemptResponse attempt(UUID skillId, UUID questionId, String answer) {
        Question question = questionRepository.findById(questionId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Questão não encontrada"));

        if (!skillId.equals(question.getPrimarySkillId())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Questão não pertence a skill informada");
        }

        QuestionVersion current = questionVersionRepository
                .findByQuestionIdAndIsCurrentTrue(question.getId());
        if (current == null) {
            throw new IllegalArgumentException(
                    "Nenhuma versão corrente para a questão: " + questionId);
        }

        boolean correct;
        String correctAnswer;
        switch (question.getType()) {
            case "multiple_choice" -> {
                QuestionOption correctOpt = questionOptionRepository
                        .findByQuestionVersionIdAndIsCorrectTrue(current.getId());
                correctAnswer = correctOpt != null ? correctOpt.getOptionId() : null;
                correct = correctAnswer != null && correctAnswer.equals(answer);
            }
            case "true_false" -> {
                correctAnswer = extractBoolean(current.getAnswerJson());
                correct = correctAnswer != null && correctAnswer.equalsIgnoreCase(answer);
            }
            case "numeric" -> {
                correctAnswer = extractNumeric(current.getAnswerJson());
                correct = numericEquals(answer, correctAnswer);
            }
            default -> throw new IllegalArgumentException("Tipo de questão não suportado: " + question.getType());
        }

        String explanation = current.getExplanationMd();
        return new QuestionAttemptResponse(correct, explanation, correctAnswer);
    }

    /* ---------- correção numérica ---------- */

    private String extractBoolean(String answerJson) {
        try {
            // answer_json como {"type": ..., "value": ...} ou simplesmente true/false
            if (answerJson.trim().startsWith("{")) {
                JsonNode node = new ObjectMapper().readTree(answerJson);
                JsonNode value = node.get("value");
                return value != null && value.asBoolean(false) ? "true" : "false";
            }
            return Boolean.parseBoolean(answerJson) ? "true" : "false";
        } catch (Exception e) {
            return null;
        }
    }

    private String extractNumeric(String answerJson) {
        try {
            JsonNode node = new ObjectMapper().readTree(answerJson);
            JsonNode value = node.get("value");
            return value != null ? value.asString() : null;
        } catch (Exception e) {
            return null;
        }
    }

    private boolean numericEquals(String userAnswer, String expected) {
        if (userAnswer == null || expected == null) return false;
        String u = userAnswer.trim().replace(',', '.');
        String e = expected.trim().replace(',', '.');

        // Comparação direta (inteiro ou decimal)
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

        // Comparação decimal com tolerância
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