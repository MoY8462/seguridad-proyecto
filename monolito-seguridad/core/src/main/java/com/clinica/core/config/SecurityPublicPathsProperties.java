package com.clinica.core.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

import java.util.ArrayList;
import java.util.List;

/**
 * Lista blanca explícita de rutas públicas. Todo lo demás queda denegado por
 * defecto (`.anyRequest().authenticated()`), tal como exige la arquitectura.
 */
@ConfigurationProperties(prefix = "security")
public class SecurityPublicPathsProperties {

    private List<String> publicPaths = new ArrayList<>(List.of(
            "/api/auth/register",
            "/api/auth/login",
            "/api/auth/verify-otp",
            "/api/auth/refresh",
            "/v3/api-docs/**",
            "/swagger-ui/**",
            "/swagger-ui.html",
            "/actuator/health"
    ));

    public List<String> getPublicPaths() {
        return publicPaths;
    }

    public void setPublicPaths(List<String> publicPaths) {
        this.publicPaths = publicPaths;
    }
}
