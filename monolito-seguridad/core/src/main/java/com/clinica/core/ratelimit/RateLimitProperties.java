package com.clinica.core.ratelimit;

import org.springframework.boot.context.properties.ConfigurationProperties;

import java.time.Duration;

@ConfigurationProperties(prefix = "security.rate-limit")
public class RateLimitProperties {

    /** Ventana de tiempo durante la cual se cuentan los intentos fallidos. */
    private Duration ventana = Duration.ofMinutes(15);

    /** Umbral de intentos fallidos que dispara CAPTCHA obligatorio en login. */
    private int umbralCaptcha = 5;

    public Duration getVentana() {
        return ventana;
    }

    public void setVentana(Duration ventana) {
        this.ventana = ventana;
    }

    public int getUmbralCaptcha() {
        return umbralCaptcha;
    }

    public void setUmbralCaptcha(int umbralCaptcha) {
        this.umbralCaptcha = umbralCaptcha;
    }
}
