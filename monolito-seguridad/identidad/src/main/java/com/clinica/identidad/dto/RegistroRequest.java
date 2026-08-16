package com.clinica.identidad.dto;

import com.clinica.identidad.entity.Rol;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record RegistroRequest(

        @NotBlank(message = "El correo es obligatorio")
        @Email(message = "El correo no tiene un formato válido")
        String correo,

        @NotBlank(message = "La contraseña es obligatoria")
        @Size(min = 12, message = "La contraseña debe tener al menos 12 caracteres")
        String password,

        @NotNull(message = "El rol es obligatorio")
        Rol rol,

        @NotBlank(message = "El CAPTCHA es obligatorio")
        String captchaToken
) {
}
