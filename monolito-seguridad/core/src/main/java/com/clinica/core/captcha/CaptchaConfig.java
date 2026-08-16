package com.clinica.core.captcha;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.autoconfigure.condition.ConditionalOnMissingBean;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;

@Configuration
@EnableConfigurationProperties(TurnstileProperties.class)
public class CaptchaConfig {

    private static final Logger log = LoggerFactory.getLogger(CaptchaConfig.class);

    /**
     * {@link TurnstileCaptchaProvider} si hay secret key configurada (TURNSTILE_SECRET_KEY),
     * o {@link MockCaptchaProvider} en su defecto (solo apto para desarrollo/pruebas).
     */
    @Bean
    @ConditionalOnMissingBean(CaptchaProvider.class)
    public CaptchaProvider captchaProvider(TurnstileProperties turnstileProperties, RestClient.Builder restClientBuilder) {
        if (turnstileProperties.getSecretKey() == null || turnstileProperties.getSecretKey().isBlank()) {
            log.warn("TURNSTILE_SECRET_KEY no configurada: usando MockCaptchaProvider (simulado) — no usar en producción");
            return new MockCaptchaProvider();
        }
        return new TurnstileCaptchaProvider(turnstileProperties.getSecretKey(), restClientBuilder);
    }
}
