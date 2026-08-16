package com.clinica.identidad.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "usuarios")
public class Usuario {

    @Id
    private UUID id;

    @Column(nullable = false, unique = true)
    private String correo;

    @Column(name = "password_hash", nullable = false)
    private String passwordHash;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Rol rol;

    @Column(name = "email_verificado", nullable = false)
    private boolean emailVerificado;

    @Column(name = "fecha_creacion", nullable = false)
    private Instant fechaCreacion;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    protected Usuario() {
    }

    public Usuario(String correo, String passwordHash, Rol rol) {
        this.id = UUID.randomUUID();
        this.correo = correo;
        this.passwordHash = passwordHash;
        this.rol = rol;
        this.emailVerificado = false;
        Instant ahora = Instant.now();
        this.fechaCreacion = ahora;
        this.updatedAt = ahora;
    }

    public void marcarEmailVerificado() {
        this.emailVerificado = true;
        this.updatedAt = Instant.now();
    }

    public UUID getId() {
        return id;
    }

    public String getCorreo() {
        return correo;
    }

    public String getPasswordHash() {
        return passwordHash;
    }

    public Rol getRol() {
        return rol;
    }

    public boolean isEmailVerificado() {
        return emailVerificado;
    }

    public Instant getFechaCreacion() {
        return fechaCreacion;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }
}
