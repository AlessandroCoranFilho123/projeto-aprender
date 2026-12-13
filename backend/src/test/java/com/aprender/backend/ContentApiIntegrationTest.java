package com.aprender.backend;

import com.aprender.backend.domain.ContentNode;
import com.aprender.backend.domain.Lesson;
import com.aprender.backend.domain.Question;
import com.aprender.backend.domain.QuestionOption;
import com.aprender.backend.domain.QuestionSkill;
import com.aprender.backend.domain.QuestionVersion;
import com.aprender.backend.domain.Skill;
import com.aprender.backend.dto.QuestionDTO;
import com.aprender.backend.repository.ContentNodeRepository;
import com.aprender.backend.repository.LessonRepository;
import com.aprender.backend.repository.QuestionOptionRepository;
import com.aprender.backend.repository.QuestionRepository;
import com.aprender.backend.repository.QuestionSkillRepository;
import com.aprender.backend.repository.QuestionVersionRepository;
import com.aprender.backend.repository.SkillRepository;
import com.aprender.backend.service.LessonService;
import com.aprender.backend.service.QuestionService;
import com.aprender.backend.service.SkillService;
import com.aprender.backend.support.EmbeddedPostgresSupport;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.support.TransactionTemplate;

import java.util.List;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
class ContentApiIntegrationTest {

    @DynamicPropertySource
    static void postgresProperties(DynamicPropertyRegistry registry) {
        EmbeddedPostgresSupport.register(registry);
    }

    @Autowired
    private ContentNodeRepository contentNodeRepository;
    @Autowired
    private SkillRepository skillRepository;
    @Autowired
    private LessonRepository lessonRepository;
    @Autowired
    private QuestionRepository questionRepository;
    @Autowired
    private QuestionVersionRepository questionVersionRepository;
    @Autowired
    private QuestionSkillRepository questionSkillRepository;
    @Autowired
    private QuestionOptionRepository questionOptionRepository;
    @Autowired
    private QuestionService questionService;
    @Autowired
    private SkillService skillService;
    @Autowired
    private LessonService lessonService;
    @Autowired
    private PlatformTransactionManager transactionManager;

    @Test
    void contextLoadsWithSchema() {
        assertThat(contentNodeRepository).isNotNull();
    }

    @Test
    void skillLessonAndQuestionProjectionUseTheNewSchema() {
        UUID subjectId = UUID.randomUUID();
        ContentNode subject = new ContentNode(
                subjectId, null, "subject", "Fundamentos", "fundamentos-conteudo-" + subjectId,
                "mathematics", 1);
        contentNodeRepository.save(subject);

        UUID skillId = UUID.randomUUID();
        Skill skill = new Skill(
                skillId, subjectId, "nat-add-" + skillId,
                "Adição de um dígito", "Somar números de um dígito", 2);
        skillRepository.save(skill);

        UUID lessonId = UUID.randomUUID();
        lessonRepository.save(new Lesson(
                lessonId, skillId, "Adição de um dígito",
                "# Adição\n\nConteúdo de exemplo.", 1));

        UUID questionId = UUID.randomUUID();
        UUID versionId = UUID.randomUUID();
        new TransactionTemplate(transactionManager).executeWithoutResult(status -> {
            questionRepository.save(new Question(
                    questionId, skillId, "multiple_choice", "easy", "nat-add-conteudo"));
            questionSkillRepository.save(new QuestionSkill(questionId, skillId));
            questionVersionRepository.save(new QuestionVersion(
                    versionId, questionId, 1,
                    "Quanto é 4 + 3?",
                    "{\"type\":\"exact_text\",\"value\":\"b\"}",
                    "4 + 3 = 7.",
                    java.time.OffsetDateTime.now(), true));
            questionOptionRepository.save(new QuestionOption(
                    UUID.randomUUID(), versionId, "b", "$7$", true, null));
            questionOptionRepository.save(new QuestionOption(
                    UUID.randomUUID(), versionId, "a", "$6$", false, "contou um a menos"));
        });

        assertThat(lessonRepository.findBySkillId(skillId)).isPresent();
        assertThat(lessonService.getLessonBySkill(skillId).getTitle())
                .isEqualTo("Adição de um dígito");
        assertThat(questionRepository.findBySkillId(skillId)).hasSize(1);
        assertThat(questionRepository.countBySkill(skillId)).isEqualTo(1);
        assertThat(questionRepository.countBySkillAndDifficulty(skillId, "easy")).isEqualTo(1);

        var session = questionService.practiceSession(skillId, "easy", "10");
        assertThat(session.getAvailableCount()).isEqualTo(1);
        assertThat(session.getItems()).hasSize(1);
        QuestionDTO item = session.getItems().get(0);
        assertThat(item.getQuestionVersionId()).isEqualTo(versionId);
        assertThat(item.getOptions()).hasSize(2);

        var skillDto = skillService.getSkill(skillId);
        assertThat(skillDto.getQuestionCount()).isEqualTo(1);
        assertThat(skillDto.getDifficultyCounts()).containsEntry("easy", 1L);
        assertThat(skillDto.getSubjectSlug()).isEqualTo(subject.getSlug());
    }

    @Test
    void skillQuestionCountsAreAggregatedByQuestionSkill() {
        UUID subjectId = UUID.randomUUID();
        contentNodeRepository.save(new ContentNode(
                subjectId, null, "subject", "Fundamentos", "fundamentos-contagem-" + subjectId,
                "mathematics", 1));
        UUID skillId = UUID.randomUUID();
        skillRepository.save(new Skill(
                skillId, subjectId, "nat-count-" + skillId, "Contagem", null, 101));
        UUID secondarySkillId = UUID.randomUUID();
        skillRepository.save(new Skill(
                secondarySkillId, subjectId, "nat-count-b-" + skillId,
                "Contagem associada", null, 102));

        saveNumericQuestion(skillId, "easy", "q1-" + skillId, 1);
        saveNumericQuestion(skillId, "hard", "q2-" + skillId, 2);
        saveNumericQuestion(List.of(skillId, secondarySkillId), "medium",
                "q3-" + skillId, 3);

        var counts = questionRepository
                .countBySkillIds(List.of(skillId, secondarySkillId))
                .stream()
                .collect(java.util.stream.Collectors.toMap(
                        QuestionRepository.SkillQuestionCount::getSkillId,
                        QuestionRepository.SkillQuestionCount::getTotal));
        assertThat(counts)
                .containsEntry(skillId, 3L)
                .containsEntry(secondarySkillId, 1L);

        var byDifficulty = questionRepository
                .countBySkillIdsGroupByDifficulty(List.of(skillId, secondarySkillId))
                .stream()
                .collect(java.util.stream.Collectors.toMap(
                        row -> row.getSkillId() + ":" + row.getDifficulty(),
                        QuestionRepository.SkillDifficultyCount::getTotal));
        assertThat(byDifficulty)
                .containsEntry(skillId + ":easy", 1L)
                .containsEntry(skillId + ":hard", 1L)
                .containsEntry(skillId + ":medium", 1L)
                .containsEntry(secondarySkillId + ":medium", 1L);
    }

    private void saveNumericQuestion(UUID skillId, String difficulty, String slug, int answer) {
        saveNumericQuestion(List.of(skillId), difficulty, slug, answer);
    }

    private void saveNumericQuestion(List<UUID> skillIds, String difficulty, String slug, int answer) {
        UUID questionId = UUID.randomUUID();
        new TransactionTemplate(transactionManager).executeWithoutResult(status -> {
            questionRepository.save(new Question(
                    questionId, skillIds.get(0), "numeric", difficulty, slug));
            for (UUID skillId : skillIds) {
                questionSkillRepository.save(new QuestionSkill(questionId, skillId));
            }
            questionVersionRepository.save(new QuestionVersion(
                    UUID.randomUUID(), questionId, 1, "Quanto é?",
                    "{\"type\":\"exact_integer\",\"value\":" + answer + "}",
                    "Resposta: " + answer + ".", java.time.OffsetDateTime.now(), true));
        });
    }
}
