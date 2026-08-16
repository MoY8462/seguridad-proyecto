package com.clinica.core.captcha;

/**
 * Puerto hacia el proveedor real de CAPTCHA (p. ej. reCAPTCHA/hCaptcha).
 * La implementación real queda fuera del alcance académico; ver {@link MockCaptchaProvider}.
 */
public interface CaptchaProvider {

    boolean verificar(String token, String remoteIp);
}
