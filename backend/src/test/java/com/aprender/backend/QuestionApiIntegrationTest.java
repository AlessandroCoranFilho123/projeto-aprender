package com.aprender.backend;

import static org.assertj.core.api.Assertions.assertThat;

import com.aprender.backend.domain.ContentNode;
import com.aprender.backend.domain.Question;
import com.aprender.backend.domain.QuestionVersion;
import com.aprender.backend.domain.Skill;
import com.aprender.backend.dto.QuestionDTO;
import com.aprender.backend.dto.SkillDTO;
import com.aprender.backend.repository.ContentNodeRepository;
import com.aprender.backend.repository.QuestionRepository;
import com.aprender.backend.repository.QuestionVersionRepository;
import com.aprender.backend.repository.SkillRepository;
import java.time.LocalDateTime;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.test.context.TestPropertySource;
import org.springframework.web.client.RestClient;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@TestPropertySource(properties = {
    "spring.datasource.url=jdbc:h2:mem:question-api;MODE=PostgreSQL;DATABASE_TO_LOWER=TRUE;DB_CLOSE_DELAY=-1",
    "spring.datasource.driver-class-name=org.h2.Driver",
    "spring.flyway.enabled=true"
})
class QuestionApiIntegrationTest {

    @LocalServerPort
    private int port;

    @Autowired
    private ContentNodeRepository contentNodeRepository;
    @Autowired
    private SkillRepository skillRepository;
    @Autowired
    private QuestionRepository questionRepository;
    @Autowired
    private QuestionVersionRepository questionVersionRepository;

    private RestClient client() {
        return RestClient.create("http://localhost:" + port);
    }

    @Test
    void filtersQuestionsByDifficultyAndExposesDifficultyCounts() {
        UUID subjectId = UUID.randomUUID();
        contentNodeRepository.save(new ContentNode(
                subjectId, null, "subject", "Fundamentos", "fundamentos-api", "mathematics", 1));

        UUID skillId = UUID.randomUUID();
        skillRepository.save(new Skill(
                skillId, subjectId, "nat-add-api",
                "Adição de um dígito", "Somar números de um dígito", 101));

        UUID easyId = saveNumericQuestion(skillId, "easy", "nat-add-api-easy", 8);
        UUID mediumId = saveNumericQuestion(skillId, "medium", "nat-add-api-medium", 15);

        QuestionDTO[] easy = client().get()
                .uri("/api/skills/{skillId}/questions?difficulty=easy", skillId)
                .retrieve()
                .body(QuestionDTO[].class);
        assertThat(easy).hasSize(1);
        assertThat(easy[0].getId()).isEqualTo(easyId);
        assertThat(easy[0].getDifficulty()).isEqualTo("easy");

        QuestionDTO[] medium = client().get()
                .uri("/api/skills/{skillId}/questions?difficulty=medium", skillId)
                .retrieve()
                .body(QuestionDTO[].class);
        assertThat(medium).hasSize(1);
        assertThat(medium[0].getId()).isEqualTo(mediumId);
        assertThat(medium[0].getDifficulty()).isEqualTo("medium");

        QuestionDTO[] hard = client().get()
                .uri("/api/skills/{skillId}/questions?difficulty=hard", skillId)
                .retrieve()
                .body(QuestionDTO[].class);
        assertThat(hard).isEmpty();

        SkillDTO[] skills = client().get()
                .uri("/api/subjects/{subjectId}/skills", subjectId)
                .retrieve()
                .body(SkillDTO[].class);
        assertThat(skills).hasSize(1);
        assertThat(skills[0].getQuestionCount()).isEqualTo(2);
        assertThat(skills[0].getDifficultyCounts())
                .containsEntry("easy", 1L)
                .containsEntry("medium", 1L);
    }

    private UUID saveNumericQuestion(UUID skillId, String difficulty, String slug, int answer) {
        UUID questionId = UUID.randomUUID();
        questionRepository.save(new Question(
                questionId, skillId, "numeric", difficulty, slug));
        questionVersionRepository.save(new QuestionVersion(
                UUID.randomUUID(), questionId, 1,
                "Qual é o resultado?",
                "{\"type\":\"exact_integer\",\"value\":" + answer + "}",
                "Resposta: " + answer + ".",
                LocalDateTime.now(), true));
        return questionId;
    }
}
