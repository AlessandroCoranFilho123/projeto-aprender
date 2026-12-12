# Build reproduzivel a partir do codigo-fonte (Render usa este Dockerfile).
FROM maven:3.9-eclipse-temurin-21 AS build

WORKDIR /build

COPY pom.xml .
RUN mvn -B -ntp dependency:go-offline

COPY src ./src
RUN mvn -B -ntp -DskipTests package

FROM eclipse-temurin:21-jre-alpine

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
