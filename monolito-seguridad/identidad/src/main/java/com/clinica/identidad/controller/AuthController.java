package com.clinica.identidad.controller;

import com.clinica.core.error.TokenInvalidoException;
import com.clinica.core.security.AuthenticatedUser;
import com.clinica.core.security.UsuarioActual;
import com.clinica.identidad.dto.AccessTokenResponse;
import com.clinica.identidad.dto.LoginRequest;
import com.clinica.identidad.dto.LoginResponse;
import com.clinica.identidad.dto.MensajeResponse;
import com.clinica.identidad.dto.RegistroRequest;
import com.clinica.identidad.dto.RegistroResponse;
import com.clinica.identidad.dto.TokenResponse;
import com.clinica.identidad.dto.VerifyOtpApiResponse;
import com.clinica.identidad.dto.VerifyOtpRequest;
import com.clinica.identidad.dto.VerifyOtpResponse;
import com.clinica.identidad.security.RefreshTokenCookieFactory;
import com.clinica.identidad.service.AuthService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "Autenticación")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final RefreshTokenCookieFactory refreshTokenCookieFactory;

    public AuthController(AuthService authService, RefreshTokenCookieFactory refreshTokenCookieFactory) {
        this.authService = authService;
        this.refreshTokenCookieFactory = refreshTokenCookieFactory;
    }

    @PostMapping("/register")
    public ResponseEntity<RegistroResponse> registrar(@Valid @RequestBody RegistroRequest request,
                                                        HttpServletRequest httpRequest) {
        RegistroResponse response = authService.registrar(request, httpRequest.getRemoteAddr());
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request,
                                                HttpServletRequest httpRequest) {
        return ResponseEntity.ok(authService.login(request, httpRequest.getRemoteAddr()));
    }

    @PostMapping("/verify-otp")
    public ResponseEntity<VerifyOtpApiResponse> verificarOtp(@Valid @RequestBody VerifyOtpRequest request) {
        VerifyOtpResponse resultado = authService.verificarOtp(request);
        if (resultado.tokens() == null) {
            return ResponseEntity.ok(new VerifyOtpApiResponse(resultado.mensaje(), null));
        }

        ResponseCookie cookie = refreshTokenCookieFactory.crear(resultado.tokens().refreshToken());
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(new VerifyOtpApiResponse(resultado.mensaje(), AccessTokenResponse.desde(resultado.tokens())));
    }

    @PostMapping("/refresh")
    public ResponseEntity<AccessTokenResponse> refrescar(
            @CookieValue(name = RefreshTokenCookieFactory.NOMBRE_COOKIE, required = false) String refreshToken) {
        if (refreshToken == null || refreshToken.isBlank()) {
            throw new TokenInvalidoException("No se encontró la cookie de sesión (refresh token)");
        }

        TokenResponse tokens = authService.refrescar(refreshToken);
        ResponseCookie cookie = refreshTokenCookieFactory.crear(tokens.refreshToken());
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(AccessTokenResponse.desde(tokens));
    }

    @PostMapping("/logout")
    public ResponseEntity<MensajeResponse> logout(@UsuarioActual AuthenticatedUser usuarioActual) {
        authService.logout(usuarioActual);
        ResponseCookie cookie = refreshTokenCookieFactory.limpiar();
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(new MensajeResponse("Sesión cerrada correctamente"));
    }
}
