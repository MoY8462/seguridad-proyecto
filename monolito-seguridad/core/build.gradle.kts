plugins {
    `java-library`
}

dependencies {
    // Web, seguridad, validación y JPA se exponen como `api` porque las clases
    // de :core (filtro JWT, AttributeConverter, DTOs de error) se usan en las
    // firmas públicas de :identidad y :perfil.
    api("org.springframework.boot:spring-boot-starter-web")
    api("org.springframework.boot:spring-boot-starter-security")
    api("org.springframework.boot:spring-boot-starter-data-redis")
    api("org.springframework.boot:spring-boot-starter-validation")
    api("org.springframework.boot:spring-boot-starter-data-jpa")

    implementation("org.springframework.boot:spring-boot-starter-actuator")

    // JWT RS256
    api("com.nimbusds:nimbus-jose-jwt:9.41.2")

    // Rate limiting distribuido (Redis) para intentos de login / CAPTCHA adaptativo
    api("com.bucket4j:bucket4j_jdk17-core:8.14.0")
    api("com.bucket4j:bucket4j_jdk17-lettuce:8.14.0")
    api("io.lettuce:lettuce-core")
}
