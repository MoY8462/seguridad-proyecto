package com.clinica.core.error;

import org.springframework.http.HttpStatus;

public class DatosInvalidosException extends ApiException {
    public DatosInvalidosException(String detalle) {
        super(HttpStatus.BAD_REQUEST, "datos-invalidos", "Datos inválidos", detalle);
    }
}
