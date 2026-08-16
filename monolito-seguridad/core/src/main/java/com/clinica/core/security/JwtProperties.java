package com.clinica.core.security;

import org.springframework.boot.context.properties.ConfigurationProperties;

import java.time.Duration;

/**
 * Configuración compartida de JWT. El campo {@code privateKey} solo se usa desde
 * :identidad (único módulo autorizado a firmar); :core y el resto de módulos
 * solo leen {@code publicKey} para validar.
 */
@ConfigurationProperties(prefix = "security.jwt")
public class JwtProperties {

    /** Contenido PEM de la llave pública RSA (JWT_PUBLIC_KEY). Usado por :core para validar. */
    private String publicKey;

    /** Contenido PEM de la llave privada RSA (JWT_PRIVATE_KEY). Usado únicamente por :identidad para firmar. */
    private String privateKey;

    private String issuer = "salud-auth";

    private Duration accessTokenTtl = Duration.ofMinutes(15);

    private Duration refreshTokenTtl = Duration.ofDays(7);

    public String getPublicKey() {
        return publicKey;
    }

    public void setPublicKey(String publicKey) {
        this.publicKey = publicKey;
    }

    public String getPrivateKey() {
        return privateKey;
    }

    public void setPrivateKey(String privateKey) {
        this.privateKey = privateKey;
    }

    public String getIssuer() {
        return issuer;
    }

    public void setIssuer(String issuer) {
        this.issuer = issuer;
    }

    public Duration getAccessTokenTtl() {
        return accessTokenTtl;
    }

    public void setAccessTokenTtl(Duration accessTokenTtl) {
        this.accessTokenTtl = accessTokenTtl;
    }

    public Duration getRefreshTokenTtl() {
        return refreshTokenTtl;
    }

    public void setRefreshTokenTtl(Duration refreshTokenTtl) {
        this.refreshTokenTtl = refreshTokenTtl;
    }
}
