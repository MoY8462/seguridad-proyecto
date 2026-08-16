package com.clinica.core.error;

import org.springframework.http.HttpStatus;

public class LimiteIntentosSuperadoException extends ApiException {
    public LimiteIntentosSuperadoException() {
        super(HttpStatus.TOO_MANY_REQUESTS, "limite-intentos-superado", "Demasiados intentos",
                "Se superó el número de intentos permitidos. Intente nuevamente más tarde");
    }
}
