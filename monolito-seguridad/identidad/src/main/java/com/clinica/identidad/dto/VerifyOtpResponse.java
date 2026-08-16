package com.clinica.identidad.dto;

public record VerifyOtpResponse(String mensaje, TokenResponse tokens) {

    public static VerifyOtpResponse deMensaje(String mensaje) {
        return new VerifyOtpResponse(mensaje, null);
    }

    public static VerifyOtpResponse deTokens(TokenResponse tokens) {
        return new VerifyOtpResponse("Autenticación completada", tokens);
    }
}
