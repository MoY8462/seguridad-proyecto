package com.clinica.core.error;

import org.springframework.http.HttpStatus;

public class CaptchaRequeridoException extends ApiException {
    public CaptchaRequeridoException() {
        super(HttpStatus.BAD_REQUEST, "captcha-requerido", "CAPTCHA requerido o inválido",
                "Debe resolver el CAPTCHA para continuar con esta operación");
    }
}
