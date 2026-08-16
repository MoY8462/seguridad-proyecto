plugins {
    `java-library`
}

// IMPORTANTE: este módulo NO declara `project(":identidad")`.
// Cualquier `import com.clinica.identidad.*` en :perfil no compila,
// porque esas clases simplemente no están en el classpath de este módulo.
// El usuario autenticado (id + rol) llega a los controladores de :perfil
// ya resuelto desde el JWT vía el resolver de argumentos expuesto por :core.
dependencies {
    api(project(":core"))

    runtimeOnly("org.postgresql:postgresql")
    implementation("org.flywaydb:flyway-core")
    implementation("org.flywaydb:flyway-database-postgresql")

    implementation("org.springdoc:springdoc-openapi-starter-webmvc-ui:2.6.0")
}
