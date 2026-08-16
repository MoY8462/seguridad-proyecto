package com.clinica.core.error;

import org.springframework.http.HttpStatus;

public class CredencialesInvalidasException extends ApiException {
    public CredencialesInvalidasException() {
        super(HttpStatus.UNAUTHORIZED, "credenciales-invalidas", "Credenciales inválidas",
                "El correo o la contraseña son incorrectos");
    }
}
