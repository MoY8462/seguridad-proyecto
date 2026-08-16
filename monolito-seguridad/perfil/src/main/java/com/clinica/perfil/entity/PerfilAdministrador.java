package com.clinica.perfil.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "perfil_administrador")
public class PerfilAdministrador {

    @Id
    @Column(name = "usuario_id")
    private UUID usuarioId;

    @Column(nullable = false)
    private String nombre;

    @Column(name = "nivel_permisos", nullable = false)
    private String nivelPermisos;

    private String telefono;

    private String departamento;

    @Column(name = "creado_en", nullable = false)
    private Instant creadoEn;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    protected PerfilAdministrador() {
    }

    public PerfilAdministrador(UUID usuarioId, String nombre, String telefono, String nivelPermisos,
                                String departamento) {
        this.usuarioId = usuarioId;
        this.nombre = nombre;
        this.telefono = telefono;
        this.nivelPermisos = nivelPermisos;
        this.departamento = departamento;
        Instant ahora = Instant.now();
        this.creadoEn = ahora;
        this.updatedAt = ahora;
    }

    public UUID getUsuarioId() {
        return usuarioId;
    }

    public String getNombre() {
        return nombre;
    }

    public String getTelefono() {
        return telefono;
    }

    public String getNivelPermisos() {
        return nivelPermisos;
    }

    public String getDepartamento() {
        return departamento;
    }

    public Instant getCreadoEn() {
        return creadoEn;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }
}
