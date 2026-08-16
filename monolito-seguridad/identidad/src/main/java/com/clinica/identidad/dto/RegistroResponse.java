package com.clinica.identidad.dto;

import java.util.UUID;

public record RegistroResponse(UUID usuarioId, String correo, String rol, long otpExpiraEn, String mensaje) {
}
