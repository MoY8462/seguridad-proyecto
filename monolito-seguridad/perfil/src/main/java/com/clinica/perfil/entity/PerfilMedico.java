package com.clinica.perfil.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "perfil_medico")
public class PerfilMedico {

    @Id
    @Column(name = "usuario_id")
    private UUID usuarioId;

    @Column(nullable = false)
    private String nombre;

    @Column(nullable = false)
    private String cedula;

    private String telefono;

    private String especialidad;

    private String institucion;

    @Column(name = "firma_digital")
    private String firmaDigital;

    @Column(name = "creado_en", nullable = false)
    private Instant creadoEn;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    protected PerfilMedico() {
    }

    public PerfilMedico(UUID usuarioId, String nombre, String telefono, String cedula, String especialidad,
                         String institucion, String firmaDigital) {
        this.usuarioId = usuarioId;
        this.nombre = nombre;
        this.telefono = telefono;
        this.cedula = cedula;
        this.especialidad = especialidad;
        this.institucion = institucion;
        this.firmaDigital = firmaDigital;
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

    public String getEspecialidad() {
        return especialidad;
    }

    public String getInstitucion() {
        return institucion;
    }

    public String getFirmaDigital() {
        return firmaDigital;
    }

    public Instant getCreadoEn() {
        return creadoEn;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }
}
