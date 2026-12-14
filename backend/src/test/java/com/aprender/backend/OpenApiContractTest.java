package com.aprender.backend;

import static org.assertj.core.api.Assertions.assertThat;

import com.aprender.backend.support.EmbeddedPostgresSupport;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.web.client.RestClient;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

/**
 * Gera o OpenAPI 3.1 a partir da aplicação e falha se o contrato perder
 * invariantes da ADR-0017. O arquivo versionado é regravado aqui; a CI compara
 * com o Git e falha em caso de drift.
 */
@SpringBootTest(
        webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT,
        properties = "springdoc.api-docs.enabled=true")
class OpenApiContractTest {

    @DynamicPropertySource
    static void postgresProperties(DynamicPropertyRegistry registry) {
        EmbeddedPostgresSupport.register(registry);
    }

    @LocalServerPort
    private int port;

    @Test
    void generatesOpenApi31AndWritesTheVersionedArtifact() throws Exception {
        RestClient client = RestClient.create("http://localhost:" + port);
        String yaml = new String(client.get().uri("/v3/api-docs.yaml")
                .retrieve().body(byte[].class), java.nio.charset.StandardCharsets.UTF_8);
        String json = new String(client.get().uri("/v3/api-docs")
                .retrieve().body(byte[].class), java.nio.charset.StandardCharsets.UTF_8);

        assertThat(yaml).isNotBlank();
        ApiContract contract = ApiContract.parse(json);

        assertThat(contract.openapi()).startsWith("3.1");
        assertThat(contract.infoTitle()).isEqualTo("Projeto Aprender API");
        assertThat(contract.hasProblemJsonError()).isTrue();
        assertThat(contract.paths()).doesNotContain("/api/v1/hello", "/actuator/health");
        assertThat(contract.paths()).contains(
                "/api/v1/subjects",
                "/api/v1/subjects/{slug}/skills",
                "/api/v1/skills/{skillId}",
                "/api/v1/skills/{skillId}/lesson",
                "/api/v1/skills/{skillId}/practice-session",
                "/api/v1/skills/{skillId}/questions/{questionId}/attempt");
        assertThat(contract.paths()).allSatisfy(path ->
                assertThat(path).startsWith("/api/v1/"));

        assertThat(contract.enumValues("QuestionDTO", "type"))
                .containsExactly("multiple_choice", "true_false", "numeric");
        assertThat(contract.enumValues("QuestionDTO", "difficulty"))
                .containsExactly("easy", "medium", "hard");

        assertThat(contract.schema("QuestionAttemptResponse").get("properties").has("correctAnswer")).isTrue();
        assertThat(contract.isNullable("QuestionAttemptResponse", "correctAnswer")).isTrue();
        assertThat(contract.required("QuestionAttemptResponse"))
                .contains("questionVersionId", "versionNumber", "correct", "explanation");
        assertThat(contract.required("QuestionAttemptRequest"))
                .contains("answer", "questionVersionId");
        assertThat(contract.required("ApiProblem")).contains("code", "type", "title", "status");
        assertThat(contract.schema("ApiProblem").get("properties").has("traceId")).isTrue();

        Path projectDir = Paths.get("").toAbsolutePath();
        Path repoRoot = Files.isRegularFile(projectDir.resolve("backend/pom.xml"))
                ? projectDir
                : projectDir.getParent();
        Path output = repoRoot.resolve("docs/api/openapi.yaml");
        Files.createDirectories(output.getParent());
        Files.writeString(output, yaml);
    }

    private record ApiContract(JsonNode root) {

        static ApiContract parse(String json) {
            return new ApiContract(new ObjectMapper().readTree(json));
        }

        String openapi() {
            return root.get("openapi").asString();
        }

        String infoTitle() {
            return root.get("info").get("title").asString();
        }

        boolean hasProblemJsonError() {
            return root.get("paths").get("/api/v1/subjects").get("get")
                    .get("responses").get("500").get("content")
                    .has("application/problem+json");
        }

        java.util.List<String> paths() {
            return root.get("paths").propertyNames().stream()
                    .sorted()
                    .toList();
        }

        JsonNode schema(String name) {
            return root.get("components").get("schemas").get(name);
        }

        java.util.List<String> enumValues(String schemaName, String property) {
            return schema(schemaName).get("properties").get(property).get("enum").valueStream()
                    .map(JsonNode::asString)
                    .toList();
        }

        java.util.List<String> required(String name) {
            JsonNode required = schema(name).get("required");
            if (required == null || !required.isArray()) {
                return java.util.List.of();
            }
            return required.valueStream().map(JsonNode::asString).toList();
        }

        boolean isNullable(String schemaName, String property) {
            JsonNode propertySchema = schema(schemaName).get("properties").get(property);
            if (propertySchema == null) {
                return false;
            }
            if (propertySchema.path("nullable").asBoolean(false)) {
                return true;
            }
            JsonNode type = propertySchema.get("type");
            return type != null && type.isArray()
                    && type.valueStream().map(JsonNode::asString).anyMatch("null"::equals);
        }
    }
}
