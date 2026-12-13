# syntax=docker/dockerfile:1
# Build reproduzivel a partir do codigo-fonte (Render usa este Dockerfile).
# Bases fixadas por digest (INF-05); atualize o digest ao atualizar a tag.
FROM maven:3.9-eclipse-temurin-21@sha256:99e61abcff91a9b1333463bd8451fb18495d6eba9250ac66a338b518f8278320 AS build

WORKDIR /build

# O Maven Central aplica rate limit (HTTP 429); a cache do BuildKit evita
# baixar tudo a cada build e as tentativas com espera absorvem 429 transitório.
COPY pom.xml .
RUN --mount=type=cache,target=/root/.m2/repository \
    for attempt in 1 2 3; do \
      echo "dependency:go-offline (tentativa ${attempt})"; \
      mvn -B -ntp dependency:go-offline && exit 0; \
      echo "falhou; nova tentativa em 20s" >&2; sleep 20; \
    done; \
    echo "dependency:go-offline falhou apos 3 tentativas" >&2; exit 1

COPY src ./src
RUN --mount=type=cache,target=/root/.m2/repository \
    for attempt in 1 2 3; do \
      echo "package (tentativa ${attempt})"; \
      mvn -B -ntp -DskipTests package && exit 0; \
      echo "falhou; nova tentativa em 20s" >&2; sleep 20; \
    done; \
    echo "package falhou apos 3 tentativas" >&2; exit 1

FROM eclipse-temurin:21-jre-alpine@sha256:5d7689f47d670aca766b9503a70bccc2d73b4eb9221ae8f714ae958313c4ce70

# curl e usado pelo healthcheck do docker-compose.
RUN apk add --no-cache curl \
    && addgroup -S app \
    && adduser -S app -G app

WORKDIR /app

COPY --from=build --chown=app:app /build/target/backend-0.0.1-SNAPSHOT.jar app.jar

USER app

EXPOSE 8080
# O Render define PORT em tempo de execucao; localmente o compose usa 8080.
ENV PORT=8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=90s --retries=3 \
    CMD curl -fsS "http://127.0.0.1:${PORT}/api/v1/health" || exit 1

ENTRYPOINT ["java", "-jar", "app.jar"]