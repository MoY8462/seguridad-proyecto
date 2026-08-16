package com.clinica.identidad.dto;

import java.util.UUID;

public record LoginResponse(UUID usuarioId, boolean requiereCaptcha, boolean otpEnviado, long otpExpiraEn, String mensaje) {
}
