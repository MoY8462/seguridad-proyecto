package com.clinica.perfil.dto;

import jakarta.validation.constraints.NotBlank;

import java.math.BigDecimal;
import java.util.UUID;

/**
 * DTO único para completar el perfil (RF-03). El usuario_id y el rol NUNCA vienen
 * en este body — se resuelven en el controlador desde el JWT ya validado (@UsuarioActual).
 * Los campos usados dependen del rol del usuario autenticado; el servicio valida
 * cuáles son obligatorios según ese rol.
 */
public record CompletarPerfilRequest(

        @NotBlank(message = "El nombre es obligatorio")
        String nombre,

        String telefono,

        // --- Específicos de PACIENTE ---
        Integer edad,
        BigDecimal peso,
        BigDecimal talla,
        String genero,
        String tipoDiabetes,
        String comorbilidades,
        String glucosaPromedio,
        String numeroSeguroSocial,
        UUID medicoTratanteId,
        String contactoEmergenciaNombre,
        String contactoEmergenciaTelefono,

        // --- Específicos de MEDICO / ENFERMERA ---
        String cedula,
        String especialidad,
        String institucion,
        String firmaDigital,
        String area,

        // --- Específicos de ADMINISTRADOR ---
        String nivelPermisos,
        String departamento
) {
}
