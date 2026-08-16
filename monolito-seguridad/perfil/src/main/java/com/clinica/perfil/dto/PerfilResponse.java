package com.clinica.perfil.dto;

import java.math.BigDecimal;
import java.util.UUID;

public record PerfilResponse(
        UUID usuarioId,
        String rol,
        String nombre,
        String telefono,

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

        String cedula,
        String especialidad,
        String institucion,
        String firmaDigital,
        String area,

        String nivelPermisos,
        String departamento
) {
}
