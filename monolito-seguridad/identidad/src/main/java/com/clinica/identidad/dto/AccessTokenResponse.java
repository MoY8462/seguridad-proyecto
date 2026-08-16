package com.clinica.identidad.dto;

public record AccessTokenResponse(String accessToken, String tokenType, long expiraEnSegundos) {

    public static AccessTokenResponse desde(TokenResponse tokens) {
        return new AccessTokenResponse(tokens.accessToken(), tokens.tokenType(), tokens.expiraEnSegundos());
    }
}
