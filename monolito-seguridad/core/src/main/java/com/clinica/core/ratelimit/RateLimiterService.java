package com.clinica.core.ratelimit;

import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import io.github.bucket4j.BucketConfiguration;
import io.github.bucket4j.Refill;
import io.github.bucket4j.distributed.proxy.ProxyManager;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.stereotype.Service;

import java.util.function.Supplier;

/**
 * Contador de intentos fallidos de login por usuario_id / IP, respaldado en Redis
 * vía Bucket4j, con ventana de {@link RateLimitProperties#getVentana()}. Al agotarse
 * el "presupuesto" de intentos se exige CAPTCHA obligatorio en login (RF-06).
 */
@Service
@EnableConfigurationProperties(RateLimitProperties.class)
public class RateLimiterService {

    private static final String PREFIJO = "ratelimit:login:";

    private final ProxyManager<String> proxyManager;
    private final RateLimitProperties properties;

    public RateLimiterService(ProxyManager<String> proxyManager, RateLimitProperties properties) {
        this.proxyManager = proxyManager;
        this.properties = properties;
    }

    /**
     * Registra un intento fallido para {@code clave} (usuario_id o IP).
     * Devuelve {@code true} si el intento aún estaba dentro del presupuesto permitido.
     */
    public boolean registrarIntentoFallido(String clave) {
        return obtenerBucket(clave).tryConsume(1);
    }

    /** true si ya se superó el umbral de intentos fallidos en la ventana actual. */
    public boolean debeExigirCaptcha(String clave) {
        return obtenerBucket(clave).getAvailableTokens() <= 0;
    }

    /** Limpia el contador tras un login exitoso. */
    public void reiniciar(String clave) {
        proxyManager.removeProxy(llave(clave));
    }

    private Bucket obtenerBucket(String clave) {
        return proxyManager.builder().build(llave(clave), configuracion());
    }

    private Supplier<BucketConfiguration> configuracion() {
        return () -> BucketConfiguration.builder()
                .addLimit(Bandwidth.classic(properties.getUmbralCaptcha(),
                        Refill.intervally(properties.getUmbralCaptcha(), properties.getVentana())))
                .build();
    }

    private String llave(String clave) {
        return PREFIJO + clave;
    }
}
