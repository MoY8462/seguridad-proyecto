# syntax=docker/dockerfile:1

# ---------- Etapa 1: build con Gradle ----------
FROM gradle:8.10.2-jdk21 AS build
WORKDIR /workspace

COPY settings.gradle.kts build.gradle.kts gradle.properties ./
COPY core core
COPY identidad identidad
COPY perfil perfil
COPY app app

RUN gradle :app:bootJar --no-daemon -x test

# ---------- Etapa 2: imagen final, solo JRE ----------
FROM eclipse-temurin:21-jre-jammy AS runtime
WORKDIR /app

RUN groupadd --system app && useradd --system --gid app --no-create-home app

COPY --from=build /workspace/app/build/libs/app.jar ./app.jar
# Las migraciones Flyway se leen del sistema de archivos (ver app.flyway.*-location).
COPY db ./db

RUN chown -R app:app /app
USER app

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app/app.jar"]
