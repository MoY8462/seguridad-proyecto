package com.clinica.core.error;

import org.springframework.http.HttpStatus;

/**
 * Excepción base para errores de negocio expuestos como RFC 7807 Problem Details
 * por el {@link GlobalExceptionHandler}. Nunca debe transportar información interna
 * (stack traces, nombres de clase, detalles de infraestructura).
 */
public abstract class ApiException extends RuntimeException {

    private final HttpStatus status;
    private final String tipo;
    private final String titulo;

    protected ApiException(HttpStatus status, String tipo, String titulo, String detalle) {
        super(detalle);
        this.status = status;
        this.tipo = tipo;
        this.titulo = titulo;
    }

    public HttpStatus getStatus() {
        return status;
    }

    public String getTipo() {
        return tipo;
    }

    public String getTitulo() {
        return titulo;
    }
}
