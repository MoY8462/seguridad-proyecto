package com.clinica.core.security;

import com.nimbusds.jose.crypto.RSASSAVerifier;
import com.nimbusds.jwt.JWTClaimsSet;
import com.nimbusds.jwt.SignedJWT;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.security.interfaces.RSAPublicKey;
import java.time.Instant;
import java.util.Date;
import java.util.Optional;
import java.util.UUID;

/**
 * Valida JWT firmados en RS256 usando exclusivamente la llave pública.
 * Este es el único punto de verificación de tokens en toda la aplicación.
 */
@Component
public class JwtVerifier {

    private static final Logger log = LoggerFactory.getLogger(JwtVerifier.class);

    private final RSAPublicKey publicKey;
    private final JwtProperties properties;

    public JwtVerifier(RSAPublicKey jwtPublicKey, JwtProperties properties) {
        this.publicKey = jwtPublicKey;
        this.properties = properties;
    }

    public Optional<JwtClaimsData> verificar(String token) {
        try {
            SignedJWT signedJwt = SignedJWT.parse(token);
            if (!signedJwt.verify(new RSASSAVerifier(publicKey))) {
                return Optional.empty();
            }
            JWTClaimsSet claims = signedJwt.getJWTClaimsSet();

            if (!properties.getIssuer().equals(claims.getIssuer())) {
                return Optional.empty();
            }
            Date exp = claims.getExpirationTime();
            if (exp == null || exp.before(new Date())) {
                return Optional.empty();
            }
            String rol = claims.getStringClaim("rol");
            String jti = claims.getJWTID();
            if (rol == null || jti == null) {
                return Optional.empty();
            }

            return Optional.of(new JwtClaimsData(
                    UUID.fromString(claims.getSubject()),
                    rol,
                    jti,
                    claims.getIssueTime().toInstant(),
                    exp.toInstant()
            ));
        } catch (Exception e) {
            log.debug("Token JWT inválido: {}", e.getMessage());
            return Optional.empty();
        }
    }

    public long segundosRestantes(JwtClaimsData claims) {
        long restantes = claims.expiraEn().getEpochSecond() - Instant.now().getEpochSecond();
        return Math.max(restantes, 0);
    }
}
