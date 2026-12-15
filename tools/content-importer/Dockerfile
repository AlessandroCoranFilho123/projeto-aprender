# syntax=docker/dockerfile:1
# Build reproduzivel a partir do codigo-fonte. A imagem final nao tem Maven
# nem codigo-fonte; apenas o jar sombreado e o JRE.
FROM maven:3.9-eclipse-temurin-21@sha256:99e61abcff91a9b1333463bd8451fb18495d6eba9250ac66a338b518f8278320 AS build

WORKDIR /build

# O Maven Central (atrás do Cloudflare) aplica rate limit (HTTP 429) em IPs
# compartilhados de CI. A cache do BuildKit torna cada tentativa retomável, pois
# o que já foi baixado permanece em /root/.m2/repository; o backoff exponencial
# dá tempo o limite de reivindicar antes da próxima tentativa.
COPY pom.xml .
RUN --mount=type=cache,target=/root/.m2/repository \
    attempt=1; delay=15; max=6; \
    while :; do \
      echo "dependency:go-offline (tentativa ${attempt}/${max})"; \
      if mvn -B -ntp dependency:go-offline; then exit 0; fi; \
      if [ "${attempt}" -ge "${max}" ]; then \
        echo "dependency:go-offline falhou apos ${max} tentativas" >&2; \
        exit 1; \
      fi; \
      echo "falhou; nova tentativa em ${delay}s" >&2; \
      sleep "${delay}"; \
      attempt=$((attempt + 1)); \
      delay=$((delay * 2)); \
      if [ "${delay}" -gt 180 ]; then delay=180; fi; \
    done

COPY src ./src
RUN --mount=type=cache,target=/root/.m2/repository \
    attempt=1; delay=15; max=6; \
    while :; do \
      echo "package (tentativa ${attempt}/${max})"; \
      if mvn -B -ntp -DskipTests package; then exit 0; fi; \
      if [ "${attempt}" -ge "${max}" ]; then \
        echo "package falhou apos ${max} tentativas" >&2; \
        exit 1; \
      fi; \
      echo "falhou; nova tentativa em ${delay}s" >&2; \
      sleep "${delay}"; \
      attempt=$((attempt + 1)); \
      delay=$((delay * 2)); \
      if [ "${delay}" -gt 180 ]; then delay=180; fi; \
    done

FROM eclipse-temurin:21-jre-alpine@sha256:5d7689f47d670aca766b9503a70bccc2d73b4eb9221ae8f714ae958313c4ce70

RUN addgroup -S app && adduser -S app -G app

WORKDIR /app
COPY --from=build --chown=app:app /build/target/content-importer-0.0.1-SNAPSHOT.jar app.jar

USER app

ENTRYPOINT ["java", "-jar", "app.jar"]