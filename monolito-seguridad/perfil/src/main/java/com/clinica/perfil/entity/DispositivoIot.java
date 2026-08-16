package com.clinica.perfil.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

/** Soporta RF-11: vinculación de dispositivos IoT al perfil de un paciente. */
@Entity
@Table(name = "perfil_paciente_dispositivo")
public class DispositivoIot {

    @Id
    private UUID id;

    @Column(name = "usuario_id", nullable = false)
    private UUID usuarioId;

    @Column(nullable = false)
    private String tipo;

    @Column(nullable = false)
    private String identificador;

    @Column(nullable = false)
    private boolean activo;

    @Column(name = "fecha_vinculacion", nullable = false)
    private Instant fechaVinculacion;

    protected DispositivoIot() {
    }

    public DispositivoIot(UUID usuarioId, String tipo, String identificador) {
        this.id = UUID.randomUUID();
        this.usuarioId = usuarioId;
        this.tipo = tipo;
        this.identificador = identificador;
        this.activo = true;
        this.fechaVinculacion = Instant.now();
    }

    public UUID getId() {
        return id;
    }

    public UUID getUsuarioId() {
        return usuarioId;
    }

    public String getTipo() {
        return tipo;
    }

    public String getIdentificador() {
        return identificador;
    }

    public boolean isActivo() {
        return activo;
    }

    public Instant getFechaVinculacion() {
        return fechaVinculacion;
    }
}
