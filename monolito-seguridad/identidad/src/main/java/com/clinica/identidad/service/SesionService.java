package com.clinica.identidad.service;

import com.clinica.core.security.JwtIssuer;
import com.clinica.identidad.entity.Sesion;
import com.clinica.identidad.repository.SesionRepository;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Instant;
import java.util.Base64;
import java.util.HexFormat;
import java.util.UUID;

/**
 * Emite y rota refresh tokens opacos (RF-09). Solo el hash SHA-256 se persiste
 * en `sesiones.refresh_token_hash`; el valor en claro se entrega una única vez al cliente.
 */
@Service
public class SesionService {

    private final SesionRepository sesionRepository;
    private final JwtIssuer jwtIssuer;
    private final SecureRandom secureRandom = new SecureRandom();

    public SesionService(SesionRepository sesionRepository, JwtIssuer jwtIssuer) {
        this.sesionRepository = sesionRepository;
        this.jwtIssuer = jwtIssuer;
    }

    public String crear(UUID usuarioId) {
        String refreshToken = generarTokenOpaco();
        Instant expiracion = Instant.now().plus(jwtIssuer.refreshTokenTtl());
        Sesion sesion = new Sesion(usuarioId, hash(refreshToken), expiracion);
        sesionRepository.save(sesion);
        return refreshToken;
    }

    /** Valida el refresh token vigente, lo revoca y crea uno nuevo (rotación). */
    public RotacionResultado rotar(String refreshTokenActual) {
        Sesion sesion = sesionRepository.findByRefreshTokenHash(hash(refreshTokenActual))
                .filter(Sesion::estaVigente)
                .orElse(null);
        if (sesion == null) {
            return null;
        }
        sesion.revocar();
        sesionRepository.save(sesion);

        String nuevoRefreshToken = crear(sesion.getUsuarioId());
        return new RotacionResultado(sesion.getUsuarioId(), nuevoRefreshToken);
    }

    private String generarTokenOpaco() {
        byte[] bytes = new byte[32];
        secureRandom.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    private String hash(String valor) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            return HexFormat.of().formatHex(digest.digest(valor.getBytes(StandardCharsets.UTF_8)));
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }

    public record RotacionResultado(UUID usuarioId, String nuevoRefreshToken) {
    }
}
