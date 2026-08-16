package com.clinica.core.error;

import org.springframework.http.HttpStatus;

public class RecursoNoEncontradoException extends ApiException {
    public RecursoNoEncontradoException(String detalle) {
        super(HttpStatus.NOT_FOUND, "recurso-no-encontrado", "Recurso no encontrado", detalle);
    }
}
