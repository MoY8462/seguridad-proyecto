package com.clinica.core.captcha;

import com.clinica.core.error.CaptchaRequeridoException;
import org.springframework.stereotype.Service;

@Service
public class CaptchaService {

    private final CaptchaProvider captchaProvider;

    public CaptchaService(CaptchaProvider captchaProvider) {
        this.captchaProvider = captchaProvider;
    }

    /** Lanza {@link CaptchaRequeridoException} si el token falta o el proveedor lo rechaza. */
    public void verificarObligatorio(String captchaToken, String remoteIp) {
        if (captchaToken == null || captchaToken.isBlank() || !captchaProvider.verificar(captchaToken, remoteIp)) {
            throw new CaptchaRequeridoException();
        }
    }
}
