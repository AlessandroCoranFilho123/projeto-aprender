package com.aprender.backend;

import static org.assertj.core.api.Assertions.assertThat;

import com.aprender.backend.domain.ContentNode;
import com.aprender.backend.domain.Question;
import com.aprender.backend.domain.QuestionSkill;
import com.aprender.backend.domain.QuestionVersion;
import com.aprender.backend.domain.Skill;
import com.aprender.backend.domain.SkillPrerequisite;
import com.aprender.backend.domain.SubjectResource;
import com.aprender.backend.repository.ContentNodeRepository;
import com.aprender.backend.repository.QuestionRepository;
import com.aprender.backend.repository.QuestionSkillRepository;
import com.aprender.backend.repository.QuestionVersionRepository;
import com.aprender.backend.repository.SkillPrerequisiteRepository;
import com.aprender.backend.repository.SkillRepository;
import com.aprender.backend.repository.SubjectResourceRepository;
import com.aprender.backend.support.EmbeddedPostgresSupport;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;
import org.hibernate.SessionFactory;
import org.hibernate.stat.Statistics;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.orm.jpa.LocalContainerEntityManagerFactoryBean;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.context.TestPropertySource;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.support.TransactionTemplate;
import org.springframework.web.client.RestClient;
import tools.jackson.databind.JsonNode;

/**
 * O catálogo agregado deve custar um número fixo e pequeno de consultas,
 * independente da quantidade de temas (PERF-01). A asserção de statements
 * impede regressão para N+1 por subject.
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@TestPropertySource(properties = "spring.jpa.properties.hibernate.generate_statistics=true")
class RoadmapApiIntegrationTest {

    @DynamicPropertySource
    static void postgresProperties(DynamicPropertyRegistry registry) {
        EmbeddedPostgresSupport.register(registry);
    }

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
    @Autowired
    private QuestionSkillRepository questionSkillRepository;
    @Autowired
    private SkillPrerequisiteRepository skillPrerequisiteRepository;
    @Autowired
    private SubjectResourceRepository subjectResourceRepository;
    @Autowired
    private PlatformTransactionManager transactionManager;
    @Autowired
    private LocalContainerEntityManagerFactoryBean entityManagerFactory;

    private RestClient client() {
        return RestClient.create("http://localhost:" + port);
    }

    @Test
    void roadmapAggregatesCatalogInConstantNumberOfQueries() {
        UUID subjectA = saveSubject("matematica-roadmap-a-" + UUID.randomUUID(), "Fundamentos", 1);
        UUID skillA1 = saveSkill(subjectA, 101);
        UUID skillA2 = saveSkill(subjectA, 102);
        linkPrerequisite(skillA2, skillA1);
        saveNumericQuestion(skillA1, "easy", "roadmap-easy-" + skillA1, 2);
        saveNumericQuestion(skillA1, "medium", "roadmap-medium-" + skillA1, 3);
        saveResource(subjectA, "Toda Matéria — Fundamentos",
                "https://www.todamateria.com.br/fracoes/", "article", 0);
        saveResource(subjectA, "Vídeo de frações",
                "https://www.youtube.com/watch?v=BWFnqKYxgMo", "video", 1);

        UUID subjectB = saveSubject("matematica-roadmap-b-" + UUID.randomUUID(), "Frações", 2);
        UUID skillB1 = saveSkill(subjectB, 201);
        saveNumericQuestion(skillB1, "hard", "roadmap-hard-" + skillB1, 4);

        Statistics statistics = entityManagerFactory.getObject()
                .unwrap(SessionFactory.class).getStatistics();
        statistics.clear();

        ResponseEntity<JsonNode> response = client().get()
                .uri("/api/v1/roadmap")
                .retrieve()
                .toEntity(JsonNode.class);

        long statements = statistics.getPrepareStatementCount();
        System.out.printf("[roadmap] prepareStatementCount=%d%n", statements);
        assertThat(statements)
                .as("roadmap deve usar um número constante de consultas (+1 para o checksum da publicação)")
                .isLessThanOrEqualTo(8);

        assertThat(response.getStatusCode().value()).isEqualTo(200);
        assertThat(response.getHeaders().getETag()).isNotBlank();
        assertThat(response.getHeaders().getCacheControl()).contains("must-revalidate");

        JsonNode body = response.getBody();
        assertThat(body).isNotNull();
        JsonNode subjects = body;
        assertThat(subjects.isArray()).isTrue();

        // Verifica a forma do payload por slug.
        JsonNode a = findBySlug(subjects, contentNodeRepository.findById(subjectA).orElseThrow().getSlug());
        JsonNode b = findBySlug(subjects, contentNodeRepository.findById(subjectB).orElseThrow().getSlug());
        assertThat(a).isNotNull();
        assertThat(b).isNotNull();
        assertThat(a.get("questionCount").asLong()).isEqualTo(2);
        assertThat(b.get("questionCount").asLong()).isEqualTo(1);
        assertThat(a.get("skills")).hasSize(2);
        assertThat(a.get("skills").get(0).get("questionCount").asLong()).isEqualTo(2);
        assertThat(a.get("skills").get(0).get("difficultyCounts").get("easy").asLong()).isEqualTo(1);
        assertThat(a.get("skills").get(1).get("prerequisiteCodes").get(0).asString()).isNotBlank();
        assertThat(b.get("skills").get(0).get("discipline").asString()).isEqualTo("mathematics");
        assertThat(a.get("resources")).hasSize(2);
        assertThat(a.get("resources").get(0).get("kind").asString()).isEqualTo("article");
        assertThat(a.get("resources").get(1).get("url").asString()).contains("youtube.com");
        assertThat(b.get("resources")).isEmpty();

        // ETag: segunda chamada com If-None-Match devolve 304.
        ResponseEntity<String> cached = client().get()
                .uri("/api/v1/roadmap")
                .header(HttpHeaders.IF_NONE_MATCH, response.getHeaders().getETag())
                .retrieve()
                .toEntity(String.class);
        assertThat(cached.getStatusCode().value()).isEqualTo(304);
    }

    private JsonNode findBySlug(JsonNode subjects, String slug) {
        for (JsonNode subject : subjects) {
            if (slug.equals(subject.get("slug").asString())) {
                return subject;
            }
        }
        return null;
    }

    private UUID saveSubject(String slug, String title, int orderIndex) {
        UUID subjectId = UUID.randomUUID();
        contentNodeRepository.save(new ContentNode(
                subjectId, null, "subject", title, slug, "mathematics", orderIndex));
        return subjectId;
    }

    private UUID saveSkill(UUID subjectId, int orderIndex) {
        UUID skillId = UUID.randomUUID();
        skillRepository.save(new Skill(
                skillId, subjectId, "skill-" + skillId,
                "Habilidade " + orderIndex, "Descrição", orderIndex));
        return skillId;
    }

    private void linkPrerequisite(UUID skillId, UUID prerequisiteSkillId) {
        skillPrerequisiteRepository.save(new SkillPrerequisite(skillId, prerequisiteSkillId));
    }

    private void saveResource(UUID subjectId, String title, String url, String kind, int orderIndex) {
        subjectResourceRepository.save(new SubjectResource(
                UUID.randomUUID(), subjectId, title, url, kind, orderIndex));
    }

    private void saveNumericQuestion(UUID skillId, String difficulty, String slug, int answer) {
        UUID questionId = UUID.randomUUID();
        new TransactionTemplate(transactionManager).executeWithoutResult(status -> {
            questionRepository.save(new Question(
                    questionId, skillId, "numeric", difficulty, slug));
            questionSkillRepository.save(new QuestionSkill(questionId, skillId));
            questionVersionRepository.save(new QuestionVersion(
                    UUID.randomUUID(), questionId, 1,
                    "Quanto é?",
                    "{\"type\":\"exact_integer\",\"value\":" + answer + "}",
                    "Resposta: " + answer + ".", OffsetDateTime.now(), true));
        });
    }
}
