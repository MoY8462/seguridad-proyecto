package com.clinica.identidad.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record LoginRequest(

        @NotBlank(message = "El correo es obligatorio")
        @Email(message = "El correo no tiene un formato válido")
        String correo,

        @NotBlank(message = "La contraseña es obligatoria")
        String password,

        /** Obligatorio solo cuando el servidor indica que el umbral de intentos fallidos se superó (RF-06). */
        String captchaToken
) {
}
