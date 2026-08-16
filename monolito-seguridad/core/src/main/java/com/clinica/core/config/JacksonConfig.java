package com.clinica.core.config;

import com.fasterxml.jackson.databind.MapperFeature;
import org.springframework.boot.autoconfigure.jackson.Jackson2ObjectMapperBuilderCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Los clientes (frontend) envían enums en minúsculas por convención (ver
 * redis-keys.md: proposito = "registro" | "login"). Sin esto, Jackson exige
 * coincidencia exacta con el nombre de la constante Java y rechaza el body.
 */
@Configuration
public class JacksonConfig {

    @Bean
    public Jackson2ObjectMapperBuilderCustomizer caseInsensitiveEnumsCustomizer() {
        return builder -> builder.featuresToEnable(MapperFeature.ACCEPT_CASE_INSENSITIVE_ENUMS);
    }
}
