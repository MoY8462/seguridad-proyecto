package com.clinica.core.captcha;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Implementación simulada para entorno académico/desarrollo: acepta cualquier
 * token no vacío distinto de "INVALIDO". Sustituir por una implementación real
 * de {@link CaptchaProvider} (p. ej. reCAPTCHA) antes de un despliegue productivo.
 * Registrada como bean condicional en {@link CaptchaConfig} (no anotada @Component
 * directamente: @ConditionalOnMissingBean sobre una clase que implementa la propia
 * interfaz que comprueba no se resuelve de forma fiable fuera de un método @Bean).
 */
public class MockCaptchaProvider implements CaptchaProvider {

    private static final Logger log = LoggerFactory.getLogger(MockCaptchaProvider.class);
    private static final String TOKEN_FORZAR_FALLO = "INVALIDO";

    @Override
    public boolean verificar(String token, String remoteIp) {
        log.warn("Usando MockCaptchaProvider (simulado) — no usar en producción");
        return token != null && !token.isBlank() && !TOKEN_FORZAR_FALLO.equals(token);
    }
}
