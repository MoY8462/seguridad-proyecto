package com.clinica.perfil.dto;

import jakarta.validation.constraints.NotBlank;

public record VincularDispositivoRequest(

        @NotBlank(message = "El tipo de dispositivo es obligatorio")
        String tipo,

        @NotBlank(message = "El identificador del dispositivo es obligatorio")
        String identificador
) {
}
