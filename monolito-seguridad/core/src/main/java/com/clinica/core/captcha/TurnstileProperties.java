package com.clinica.core.captcha;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "security.captcha.turnstile")
public class TurnstileProperties {

    /** Secret key de Cloudflare Turnstile. Vacía = Turnstile deshabilitado, se usa {@link MockCaptchaProvider}. */
    private String secretKey = "";

    public String getSecretKey() {
        return secretKey;
    }

    public void setSecretKey(String secretKey) {
        this.secretKey = secretKey;
    }
}
