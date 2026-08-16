package com.clinica.perfil.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "perfil_enfermera")
public class PerfilEnfermera {

    @Id
    @Column(name = "usuario_id")
    private UUID usuarioId;

    @Column(nullable = false)
    private String nombre;

    @Column(nullable = false)
    private String cedula;

    private String telefono;

    private String area;

    private String institucion;

    @Column(name = "creado_en", nullable = false)
    private Instant creadoEn;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    protected PerfilEnfermera() {
    }

    public PerfilEnfermera(UUID usuarioId, String nombre, String telefono, String cedula, String area,
                            String institucion) {
        this.usuarioId = usuarioId;
        this.nombre = nombre;
        this.telefono = telefono;
        this.cedula = cedula;
        this.area = area;
        this.institucion = institucion;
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

    public String getCedula() {
        return cedula;
    }

    public String getArea() {
        return area;
    }

    public String getInstitucion() {
        return institucion;
    }

    public Instant getCreadoEn() {
        return creadoEn;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }
}
