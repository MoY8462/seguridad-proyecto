package com.clinica.identidad.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "sesiones")
public class Sesion {

    @Id
    private UUID id;

    @Column(name = "usuario_id", nullable = false)
    private UUID usuarioId;

    @Column(name = "refresh_token_hash", nullable = false)
    private String refreshTokenHash;

    @Column(nullable = false)
    private Instant expiracion;

    @Column(nullable = false)
    private boolean revocado;

    @Column(name = "creado_en", nullable = false)
    private Instant creadoEn;

    protected Sesion() {
    }

    public Sesion(UUID usuarioId, String refreshTokenHash, Instant expiracion) {
        this.id = UUID.randomUUID();
        this.usuarioId = usuarioId;
        this.refreshTokenHash = refreshTokenHash;
        this.expiracion = expiracion;
        this.revocado = false;
        this.creadoEn = Instant.now();
    }

    public void revocar() {
        this.revocado = true;
    }

    public boolean estaVigente() {
        return !revocado && expiracion.isAfter(Instant.now());
    }

    public UUID getId() {
        return id;
    }

    public UUID getUsuarioId() {
        return usuarioId;
    }

    public String getRefreshTokenHash() {
        return refreshTokenHash;
    }

    public Instant getExpiracion() {
        return expiracion;
    }

    public boolean isRevocado() {
        return revocado;
    }

    public Instant getCreadoEn() {
        return creadoEn;
    }
}
