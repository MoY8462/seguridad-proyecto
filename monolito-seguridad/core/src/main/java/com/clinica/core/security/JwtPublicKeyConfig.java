package com.clinica.core.security;

import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.security.interfaces.RSAPublicKey;

/**
 * :core solo construye la llave PÚBLICA. La llave privada nunca se instancia aquí.
 */
@Configuration
@EnableConfigurationProperties(JwtProperties.class)
public class JwtPublicKeyConfig {

    @Bean
    public RSAPublicKey jwtPublicKey(JwtProperties properties) {
        return PemKeyUtils.parsePublicKey(properties.getPublicKey());
    }
}
