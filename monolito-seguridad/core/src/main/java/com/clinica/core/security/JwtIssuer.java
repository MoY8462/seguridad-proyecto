package com.clinica.core.security;

import com.nimbusds.jose.JOSEException;
import com.nimbusds.jose.JWSAlgorithm;
import com.nimbusds.jose.JWSHeader;
import com.nimbusds.jose.crypto.RSASSASigner;
import com.nimbusds.jwt.JWTClaimsSet;
import com.nimbusds.jwt.SignedJWT;
import org.springframework.stereotype.Component;

import java.security.interfaces.RSAPrivateKey;
import java.time.Duration;
import java.time.Instant;
import java.util.Date;
import java.util.UUID;

/**
 * Lógica de emisión de JWT RS256, reutilizable, pero SIN estado de llave propio:
 * la {@link RSAPrivateKey} se recibe como parámetro en cada llamada. Solo :identidad
 * instancia y posee esa llave (a partir de JWT_PRIVATE_KEY) y es, por tanto, el único
 * módulo capaz de invocar {@link #emitir}. :core nunca mantiene un bean de llave privada.
 */
@Component
public class JwtIssuer {

    private final JwtProperties properties;

    public JwtIssuer(JwtProperties properties) {
        this.properties = properties;
    }

    /** Emite un JWT con claims sub (usuario_id), rol, jti, iat, exp. TTL: accessTokenTtl (15 min por defecto). */
    public String emitir(UUID usuarioId, String rol, RSAPrivateKey llavePrivada) {
        try {
            Instant ahora = Instant.now();
            Instant expira = ahora.plus(properties.getAccessTokenTtl());

            JWTClaimsSet claims = new JWTClaimsSet.Builder()
                    .subject(usuarioId.toString())
                    .claim("rol", rol)
                    .jwtID(UUID.randomUUID().toString())
                    .issuer(properties.getIssuer())
                    .issueTime(Date.from(ahora))
                    .expirationTime(Date.from(expira))
                    .build();

            SignedJWT signedJwt = new SignedJWT(new JWSHeader(JWSAlgorithm.RS256), claims);
            signedJwt.sign(new RSASSASigner(llavePrivada));
            return signedJwt.serialize();
        } catch (JOSEException e) {
            throw new IllegalStateException("Error al firmar el JWT", e);
        }
    }

    public Duration accessTokenTtl() {
        return properties.getAccessTokenTtl();
    }

    public Duration refreshTokenTtl() {
        return properties.getRefreshTokenTtl();
    }
}
