package com.aprender.backend;

import com.aprender.backend.domain.ContentNode;
import com.aprender.backend.domain.Lesson;
import com.aprender.backend.domain.Question;
import com.aprender.backend.domain.QuestionOption;
import com.aprender.backend.domain.QuestionSkill;
import com.aprender.backend.domain.QuestionVersion;
import com.aprender.backend.domain.Skill;
import com.aprender.backend.repository.ContentNodeRepository;
import com.aprender.backend.repository.LessonRepository;
import com.aprender.backend.repository.QuestionOptionRepository;
import com.aprender.backend.repository.QuestionRepository;
import com.aprender.backend.repository.QuestionSkillRepository;
import com.aprender.backend.repository.QuestionVersionRepository;
import com.aprender.backend.repository.SkillRepository;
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
    private PlatformTransactionManager transactionManager;

    @Test
    void contextLoadsWithSchema() {
        // apenas verifica que o contexto sobe com Flyway + entidades
        assert contentNodeRepository != null;
    }

    @Test
    void skillAndLessonCrud() {
        UUID subjectId = UUID.randomUUID();
        ContentNode subject = new ContentNode(
                subjectId, null, "subject", "Fundamentos", "fundamentos", "mathematics", 1);
        contentNodeRepository.save(subject);

        UUID skillId = UUID.randomUUID();
        Skill skill = new Skill(
                skillId, subjectId, "nat-add-single-digit",
                "Adição de um dígito", "Somar números de um dígito", 2);
        skillRepository.save(skill);

        UUID lessonId = UUID.randomUUID();
        Lesson lesson = new Lesson(
                lessonId, skillId, "Adição de um dígito",
                "# Adição\n\nConteúdo de exemplo.", 1);
        lessonRepository.save(lesson);

        // Verificações
        assert skillRepository.findByContentNodeIdOrderByOrderIndexAsc(subjectId).size() == 1;
        assert lessonRepository.findBySkillIdOrderByOrderIndexAsc(skillId).size() == 1;
        assert lessonRepository.findBySkillIdOrderByOrderIndexAsc(skillId).get(0).getTitle()
                .equals("Adição de um dígito");
    }

    @Test
    void questionAndCorrectionData() {
        UUID subjectId = UUID.randomUUID();
        ContentNode subject = new ContentNode(
                subjectId, null, "subject", "Fundamentos", "fundamentos-q", "mathematics", 1);
        contentNodeRepository.save(subject);

        UUID skillId = UUID.randomUUID();
        Skill skill = new Skill(
                skillId, subjectId, "nat-add-single-digit-q",
                "Adição de um dígito", "Somar números de um dígito", 2);
        skillRepository.save(skill);

        UUID questionId = UUID.randomUUID();
        UUID versionId = UUID.randomUUID();
        UUID optCorrectId = UUID.randomUUID();
        UUID optWrongId = UUID.randomUUID();
        new TransactionTemplate(transactionManager).executeWithoutResult(status -> {
            Question question = new Question(
                    questionId, skillId, "multiple_choice", "easy", "nat-add-001");
            questionRepository.save(question);
            questionSkillRepository.save(new QuestionSkill(questionId, skillId));

            QuestionVersion version = new QuestionVersion(
                    versionId, questionId, 1,
                    "Quanto é 4 + 3?",
                    "{\"type\":\"exact_integer\",\"value\":\"b\"}",
                    "4 + 3 = 7.",
                    java.time.OffsetDateTime.now(), true);
            questionVersionRepository.save(version);

            QuestionOption optCorrect = new QuestionOption(
                    optCorrectId, versionId, "b", "$7$", true, null);
            questionOptionRepository.save(optCorrect);

            QuestionOption optWrong = new QuestionOption(
                    optWrongId, versionId, "a", "$6$", false, "contou um número a menos");
            questionOptionRepository.save(optWrong);
        });

        // Verificações
        assert questionRepository.findByPrimarySkillId(skillId).size() == 1;
        assert questionRepository.findByPrimarySkillIdAndDifficulty(skillId, "easy").size() == 1;
        assert questionRepository.findByPrimarySkillIdAndDifficulty(skillId, "medium").isEmpty();

        var difficultyCounts = questionRepository
                .countBySkillIdsGroupByDifficulty(List.of(skillId));
        assert difficultyCounts.size() == 1;
        assert difficultyCounts.get(0).getDifficulty().equals("easy");
        assert difficultyCounts.get(0).getTotal() == 1;

        assert questionService.listQuestionsBySkill(skillId, "easy").size() == 1;
        assert questionService.listQuestionsBySkill(skillId, "hard").isEmpty();

        var skillDto = skillService.getSkill(subjectId, skillId);
        assert skillDto.getQuestionCount() == 1;
        assert skillDto.getDifficultyCounts().get("easy") == 1;

        var current = questionVersionRepository.findByQuestionIdAndIsCurrentTrue(questionId);
        assert current != null;
        assert current.getStatementMd().equals("Quanto é 4 + 3?");
        var correctOpt = questionOptionRepository.findByQuestionVersionIdAndIsCorrectTrue(versionId);
        assert correctOpt != null;
        assert correctOpt.getOptionId().equals("b");
    }
}