package com.clinica.core.security;

import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;

/**
 * Lista de revocación de JWT en Redis. La llave vive con TTL igual al tiempo
 * restante del token (ver redis-keys.md) — nunca se persiste en PostgreSQL.
 */
@Service
public class TokenBlacklistService {

    private static final String PREFIJO = "jwt:blacklist:";

    private final StringRedisTemplate redisTemplate;

    public TokenBlacklistService(StringRedisTemplate redisTemplate) {
        this.redisTemplate = redisTemplate;
    }

    public void revocar(String jti, Duration ttlRestante) {
        if (ttlRestante == null || ttlRestante.isNegative() || ttlRestante.isZero()) {
            return;
        }
        redisTemplate.opsForValue().set(PREFIJO + jti, "1", ttlRestante);
    }

    public boolean estaRevocado(String jti) {
        return Boolean.TRUE.equals(redisTemplate.hasKey(PREFIJO + jti));
    }
}
