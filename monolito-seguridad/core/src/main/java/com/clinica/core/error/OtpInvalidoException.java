package com.clinica.core.error;

import org.springframework.http.HttpStatus;

public class OtpInvalidoException extends ApiException {
    public OtpInvalidoException() {
        super(HttpStatus.UNAUTHORIZED, "otp-invalido", "Código OTP inválido o expirado",
                "El código de verificación es incorrecto, ya fue usado o expiró");
    }
}
