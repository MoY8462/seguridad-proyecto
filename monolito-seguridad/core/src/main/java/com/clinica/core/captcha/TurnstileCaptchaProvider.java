package com.clinica.core.captcha;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.MediaType;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;

import java.time.Duration;
import java.util.List;

/**
 * Adaptador real de {@link CaptchaProvider} contra Cloudflare Turnstile.
 * Ver: https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
 */
public class TurnstileCaptchaProvider implements CaptchaProvider {

    private static final Logger log = LoggerFactory.getLogger(TurnstileCaptchaProvider.class);
    private static final String SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
    private static final Duration TIMEOUT = Duration.ofSeconds(5);

    private final RestClient restClient;
    private final String secretKey;

    public TurnstileCaptchaProvider(String secretKey, RestClient.Builder restClientBuilder) {
        this.secretKey = secretKey;

        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout((int) TIMEOUT.toMillis());
        factory.setReadTimeout((int) TIMEOUT.toMillis());

        this.restClient = restClientBuilder
                .baseUrl(SITEVERIFY_URL)
                .requestFactory(factory)
                .build();
    }

    @Override
    public boolean verificar(String token, String remoteIp) {
        MultiValueMap<String, String> form = new LinkedMultiValueMap<>();
        form.add("secret", secretKey);
        form.add("response", token);
        if (remoteIp != null && !remoteIp.isBlank()) {
            form.add("remoteip", remoteIp);
        }

        try {
            TurnstileVerifyResponse respuesta = restClient.post()
                    .contentType(MediaType.APPLICATION_FORM_URLENCODED)
                    .body(form)
                    .retrieve()
                    .body(TurnstileVerifyResponse.class);

            if (respuesta == null) {
                log.warn("Turnstile no devolvió cuerpo de respuesta al verificar el token");
                return false;
            }
            if (!respuesta.success()) {
                log.info("Turnstile rechazó el token: {}", respuesta.errorCodes());
            }
            return respuesta.success();
        } catch (Exception e) {
            // Fail-closed: si Cloudflare no responde o hay un error de red, se trata como CAPTCHA no superado.
            log.warn("Fallo al verificar token con Turnstile, se rechaza por defecto: {}", e.getMessage());
            return false;
        }
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    private record TurnstileVerifyResponse(
            boolean success,
            @JsonProperty("error-codes") List<String> errorCodes
    ) {
    }
}
