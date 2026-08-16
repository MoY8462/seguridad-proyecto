package com.clinica.identidad.dto;

/** Forma expuesta al cliente: nunca incluye el refresh token (viaja en cookie httpOnly). */
public record VerifyOtpApiResponse(String mensaje, AccessTokenResponse tokens) {
}
