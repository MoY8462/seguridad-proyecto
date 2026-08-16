package com.clinica.perfil.entity;

import com.clinica.core.crypto.EncryptedStringConverter;
import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

/**
 * usuario_id es una referencia LÓGICA al usuario en la base `identidad`
 * (resuelta desde el JWT), nunca una FK física entre bases de datos distintas.
 */
@Entity
@Table(name = "perfil_paciente")
public class PerfilPaciente {

    @Id
    @Column(name = "usuario_id")
    private UUID usuarioId;

    @Column(nullable = false)
    private String nombre;

    private String telefono;

    private Integer edad;

    private BigDecimal peso;

    private BigDecimal talla;

    private String genero;

    @Convert(converter = EncryptedStringConverter.class)
    @Column(name = "tipo_diabetes")
    private String tipoDiabetes;

    @Convert(converter = EncryptedStringConverter.class)
    private String comorbilidades;

    @Convert(converter = EncryptedStringConverter.class)
    @Column(name = "glucosa_promedio")
    private String glucosaPromedio;

    @Convert(converter = EncryptedStringConverter.class)
    @Column(name = "numero_seguro_social")
    private String numeroSeguroSocial;

    @Column(name = "medico_tratante_id")
    private UUID medicoTratanteId;

    @Column(name = "contacto_emergencia_nombre")
    private String contactoEmergenciaNombre;

    @Column(name = "contacto_emergencia_telefono")
    private String contactoEmergenciaTelefono;

    @Column(name = "creado_en", nullable = false)
    private Instant creadoEn;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    protected PerfilPaciente() {
    }

    public PerfilPaciente(UUID usuarioId, String nombre, String telefono) {
        this.usuarioId = usuarioId;
        this.nombre = nombre;
        this.telefono = telefono;
        Instant ahora = Instant.now();
        this.creadoEn = ahora;
        this.updatedAt = ahora;
    }

    public void actualizar(Integer edad, BigDecimal peso, BigDecimal talla, String genero,
                            String tipoDiabetes, String comorbilidades, String glucosaPromedio,
                            String numeroSeguroSocial, UUID medicoTratanteId,
                            String contactoEmergenciaNombre, String contactoEmergenciaTelefono) {
        this.edad = edad;
        this.peso = peso;
        this.talla = talla;
        this.genero = genero;
        this.tipoDiabetes = tipoDiabetes;
        this.comorbilidades = comorbilidades;
        this.glucosaPromedio = glucosaPromedio;
        this.numeroSeguroSocial = numeroSeguroSocial;
        this.medicoTratanteId = medicoTratanteId;
        this.contactoEmergenciaNombre = contactoEmergenciaNombre;
        this.contactoEmergenciaTelefono = contactoEmergenciaTelefono;
        this.updatedAt = Instant.now();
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

    public Integer getEdad() {
        return edad;
    }

    public BigDecimal getPeso() {
        return peso;
    }

    public BigDecimal getTalla() {
        return talla;
    }

    public String getGenero() {
        return genero;
    }

    public String getTipoDiabetes() {
        return tipoDiabetes;
    }

    public String getComorbilidades() {
        return comorbilidades;
    }

    public String getGlucosaPromedio() {
        return glucosaPromedio;
    }

    public String getNumeroSeguroSocial() {
        return numeroSeguroSocial;
    }

    public UUID getMedicoTratanteId() {
        return medicoTratanteId;
    }

    public String getContactoEmergenciaNombre() {
        return contactoEmergenciaNombre;
    }

    public String getContactoEmergenciaTelefono() {
        return contactoEmergenciaTelefono;
    }

    public Instant getCreadoEn() {
        return creadoEn;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }
}
