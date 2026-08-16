package com.clinica.core.error;

import org.springframework.http.HttpStatus;

public class RecursoYaExisteException extends ApiException {
    public RecursoYaExisteException(String detalle) {
        super(HttpStatus.CONFLICT, "recurso-ya-existe", "El recurso ya existe", detalle);
    }
}
