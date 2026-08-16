package com.clinica.identidad.service;

import com.clinica.core.captcha.CaptchaService;
import com.clinica.core.error.CredencialesInvalidasException;
import com.clinica.core.error.OtpInvalidoException;
import com.clinica.core.error.RecursoNoEncontradoException;
import com.clinica.core.error.RecursoYaExisteException;
import com.clinica.core.error.TokenInvalidoException;
import com.clinica.core.otp.OtpProperties;
import com.clinica.core.otp.OtpProposito;
import com.clinica.core.otp.OtpService;
import com.clinica.core.ratelimit.RateLimiterService;
import com.clinica.core.security.AuthenticatedUser;
import com.clinica.core.security.JwtIssuer;
import com.clinica.core.security.TokenBlacklistService;
import com.clinica.identidad.dto.LoginRequest;
import com.clinica.identidad.dto.LoginResponse;
import com.clinica.identidad.dto.RegistroRequest;
import com.clinica.identidad.dto.RegistroResponse;
import com.clinica.identidad.dto.TokenResponse;
import com.clinica.identidad.dto.VerifyOtpRequest;
import com.clinica.identidad.dto.VerifyOtpResponse;
import com.clinica.identidad.entity.Usuario;
import com.clinica.identidad.repository.UsuarioRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.interfaces.RSAPrivateKey;
import java.time.Duration;
import java.time.Instant;

@Service
public class AuthService {

    private static final Logger log = LoggerFactory.getLogger(AuthService.class);

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final OtpService otpService;
    private final OtpProperties otpProperties;
    private final CaptchaService captchaService;
    private final RateLimiterService rateLimiterService;
    private final JwtIssuer jwtIssuer;
    private final RSAPrivateKey jwtPrivateKey;
    private final SesionService sesionService;
    private final TokenBlacklistService tokenBlacklistService;

    public AuthService(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder,
                        OtpService otpService, OtpProperties otpProperties, CaptchaService captchaService,
                        RateLimiterService rateLimiterService, JwtIssuer jwtIssuer,
                        RSAPrivateKey jwtPrivateKey, SesionService sesionService,
                        TokenBlacklistService tokenBlacklistService) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.otpService = otpService;
        this.otpProperties = otpProperties;
        this.captchaService = captchaService;
        this.rateLimiterService = rateLimiterService;
        this.jwtIssuer = jwtIssuer;
        this.jwtPrivateKey = jwtPrivateKey;
        this.sesionService = sesionService;
        this.tokenBlacklistService = tokenBlacklistService;
    }

    @Transactional("identidadTransactionManager")
    public RegistroResponse registrar(RegistroRequest request, String remoteIp) {
        // CAPTCHA obligatorio siempre en registro.
        captchaService.verificarObligatorio(request.captchaToken(), remoteIp);

        if (usuarioRepository.existsByCorreo(request.correo())) {
            throw new RecursoYaExisteException("Ya existe un usuario registrado con ese correo");
        }

        Usuario usuario = new Usuario(request.correo(), passwordEncoder.encode(request.password()), request.rol());
        usuarioRepository.save(usuario);

        String codigoOtp = otpService.generar(usuario.getId(), OtpProposito.REGISTRO);
        enviarOtp(usuario.getCorreo(), codigoOtp);

        return new RegistroResponse(usuario.getId(), usuario.getCorreo(), usuario.getRol().name(),
                otpExpiraEnMillis(), "Registro exitoso. Se envió un código de verificación (OTP)");
    }

    @Transactional(value = "identidadTransactionManager", readOnly = true)
    public LoginResponse login(LoginRequest request, String remoteIp) {
        Usuario usuario = usuarioRepository.findByCorreo(request.correo())
                .orElseThrow(CredencialesInvalidasException::new);

        String claveLimite = usuario.getId().toString();
        boolean requiereCaptcha = rateLimiterService.debeExigirCaptcha(claveLimite);
        if (requiereCaptcha) {
            captchaService.verificarObligatorio(request.captchaToken(), remoteIp);
        }

        if (!passwordEncoder.matches(request.password(), usuario.getPasswordHash())) {
            rateLimiterService.registrarIntentoFallido(claveLimite);
            throw new CredencialesInvalidasException();
        }

        rateLimiterService.reiniciar(claveLimite);

        String codigoOtp = otpService.generar(usuario.getId(), OtpProposito.LOGIN);
        enviarOtp(usuario.getCorreo(), codigoOtp);

        return new LoginResponse(usuario.getId(), requiereCaptcha, true, otpExpiraEnMillis(),
                "Credenciales válidas. Se envió un código de verificación (OTP)");
    }

    @Transactional("identidadTransactionManager")
    public VerifyOtpResponse verificarOtp(VerifyOtpRequest request) {
        Usuario usuario = usuarioRepository.findById(request.usuarioId())
                .orElseThrow(() -> new RecursoNoEncontradoException("Usuario no encontrado"));

        boolean valido = otpService.validar(usuario.getId(), request.proposito(), request.codigo());
        if (!valido) {
            throw new OtpInvalidoException();
        }

        return switch (request.proposito()) {
            // Auto-login tras verificar el correo: la contraseña ya se validó
            // en /register segundos antes, así que emitir tokens aquí no
            // relaja ninguna verificación — solo evita pedir login de nuevo.
            case REGISTRO -> {
                usuario.marcarEmailVerificado();
                usuarioRepository.save(usuario);
                yield new VerifyOtpResponse("Correo verificado correctamente", emitirTokens(usuario));
            }
            case LOGIN -> VerifyOtpResponse.deTokens(emitirTokens(usuario));
        };
    }

    @Transactional("identidadTransactionManager")
    public TokenResponse refrescar(String refreshTokenActual) {
        SesionService.RotacionResultado resultado = sesionService.rotar(refreshTokenActual);
        if (resultado == null) {
            throw new TokenInvalidoException("El refresh token no es válido, expiró o ya fue usado");
        }
        Usuario usuario = usuarioRepository.findById(resultado.usuarioId())
                .orElseThrow(() -> new RecursoNoEncontradoException("Usuario no encontrado"));

        String accessToken = jwtIssuer.emitir(usuario.getId(), usuario.getRol().name(), jwtPrivateKey);
        return TokenResponse.of(accessToken, resultado.nuevoRefreshToken(), jwtIssuer.accessTokenTtl().toSeconds());
    }

    private TokenResponse emitirTokens(Usuario usuario) {
        String accessToken = jwtIssuer.emitir(usuario.getId(), usuario.getRol().name(), jwtPrivateKey);
        String refreshToken = sesionService.crear(usuario.getId());
        return TokenResponse.of(accessToken, refreshToken, jwtIssuer.accessTokenTtl().toSeconds());
    }

    /** Agrega el jti del token vigente a la blacklist de Redis, con TTL igual al tiempo restante (RF-08). */
    public void logout(AuthenticatedUser usuarioActual) {
        Duration restante = Duration.between(Instant.now(), usuarioActual.expiraEn());
        tokenBlacklistService.revocar(usuarioActual.jti(), restante);
    }

    /** Epoch millis en el que expira el OTP recién generado, según el TTL configurado (security.otp.ttl). */
    private long otpExpiraEnMillis() {
        return Instant.now().plus(otpProperties.getTtl()).toEpochMilli();
    }

    private void enviarOtp(String correo, String codigo) {
        // Entrega real (correo/SMS) fuera de alcance académico: se registra en log.
        log.info("OTP generado para {}: {} (envío real pendiente de integrar proveedor)", correo, codigo);
    }
}
