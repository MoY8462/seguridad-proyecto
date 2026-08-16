package com.clinica.identidad.security;

import com.clinica.core.security.JwtProperties;
import com.clinica.core.security.PemKeyUtils;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.security.interfaces.RSAPrivateKey;

/**
 * Único punto de la aplicación donde se instancia la llave PRIVADA RSA (JWT_PRIVATE_KEY).
 * Este bean vive exclusivamente en :identidad — :core, :perfil y el resto de la
 * aplicación nunca tienen acceso a un {@link RSAPrivateKey}.
 */
@Configuration
public class JwtPrivateKeyConfig {

    @Bean
    public RSAPrivateKey jwtPrivateKey(JwtProperties properties) {
        return PemKeyUtils.parsePrivateKey(properties.getPrivateKey());
    }
}
