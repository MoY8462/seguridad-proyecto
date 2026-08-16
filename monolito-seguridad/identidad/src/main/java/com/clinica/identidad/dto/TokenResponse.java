package com.clinica.identidad.dto;

public record TokenResponse(String accessToken, String refreshToken, String tokenType, long expiraEnSegundos) {

    public static TokenResponse of(String accessToken, String refreshToken, long expiraEnSegundos) {
        return new TokenResponse(accessToken, refreshToken, "Bearer", expiraEnSegundos);
    }
}
