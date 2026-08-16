plugins {
    id("org.gradle.toolchains.foojay-resolver-convention") version "1.0.0"
}

rootProject.name = "salud-auth-backend"

include(":core")
include(":identidad")
include(":perfil")
include(":app")
