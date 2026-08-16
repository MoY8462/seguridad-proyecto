package com.clinica.identidad.security;

import com.clinica.core.security.JwtProperties;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Component;

/**
 * El refresh token viaja únicamente en una cookie httpOnly — nunca en el body
 * JSON ni accesible desde JS — para que un XSS no pueda robarlo. El frontend
 * ya está construido asumiendo este contrato (ver web-admin/httpClient.ts).
 */
@Component
public class RefreshTokenCookieFactory {

    public static final String NOMBRE_COOKIE = "refresh_token";
    private static final String RUTA_COOKIE = "/api/auth";

    private final JwtProperties jwtProperties;
    private final boolean cookieSecure;

    public RefreshTokenCookieFactory(JwtProperties jwtProperties,
                                      @Value("${security.cookies.secure:false}") boolean cookieSecure) {
        this.jwtProperties = jwtProperties;
        this.cookieSecure = cookieSecure;
    }

    public ResponseCookie crear(String refreshToken) {
        return base(refreshToken, jwtProperties.getRefreshTokenTtl().toSeconds()).build();
    }

    /** Cookie vacía con maxAge=0: instruye al navegador a borrarla (logout). */
    public ResponseCookie limpiar() {
        return base("", 0).build();
    }

    private ResponseCookie.ResponseCookieBuilder base(String valor, long maxAgeSegundos) {
        return ResponseCookie.from(NOMBRE_COOKIE, valor)
                .httpOnly(true)
                .secure(cookieSecure)
                .sameSite("Lax")
                .path(RUTA_COOKIE)
                .maxAge(maxAgeSegundos);
    }
}
