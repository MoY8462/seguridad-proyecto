package com.clinica.core.error;

import org.springframework.http.HttpStatus;

public class TokenInvalidoException extends ApiException {
    public TokenInvalidoException(String detalle) {
        super(HttpStatus.UNAUTHORIZED, "token-invalido", "Token inválido o expirado", detalle);
    }
}
