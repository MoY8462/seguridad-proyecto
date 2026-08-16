package com.clinica.core.otp;

import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.util.HexFormat;
import java.util.Map;
import java.util.UUID;

/**
 * OTP de un solo uso, con TTL de 5 minutos, almacenado con HASH (nunca en claro)
 * en Redis bajo la llave `otp:{proposito}:{usuario_id}` (ver redis-keys.md).
 */
@Service
@EnableConfigurationProperties(OtpProperties.class)
public class OtpService {

    private static final String CAMPO_HASH = "hash";
    private static final String CAMPO_INTENTOS = "intentos";

    private final StringRedisTemplate redisTemplate;
    private final OtpProperties properties;
    private final SecureRandom secureRandom = new SecureRandom();

    public OtpService(StringRedisTemplate redisTemplate, OtpProperties properties) {
        this.redisTemplate = redisTemplate;
        this.properties = properties;
    }

    /** Genera y almacena el hash del OTP. Devuelve el código en claro para que el
     *  llamador lo entregue por el canal correspondiente (correo/SMS) — nunca se persiste así. */
    public String generar(UUID usuarioId, OtpProposito proposito) {
        String codigo = generarCodigoNumerico();
        String llave = llave(proposito, usuarioId);

        redisTemplate.opsForHash().put(llave, CAMPO_HASH, hash(codigo));
        redisTemplate.opsForHash().put(llave, CAMPO_INTENTOS, "0");
        redisTemplate.expire(llave, properties.getTtl());

        return codigo;
    }

    public boolean validar(UUID usuarioId, OtpProposito proposito, String codigoIngresado) {
        String llave = llave(proposito, usuarioId);
        Map<Object, Object> datos = redisTemplate.opsForHash().entries(llave);
        if (datos.isEmpty()) {
            return false;
        }

        int intentos = Integer.parseInt(String.valueOf(datos.getOrDefault(CAMPO_INTENTOS, "0")));
        if (intentos >= properties.getMaxIntentos()) {
            redisTemplate.delete(llave);
            return false;
        }

        String hashAlmacenado = (String) datos.get(CAMPO_HASH);
        boolean valido = hashAlmacenado != null && hashAlmacenado.equals(hash(codigoIngresado));

        if (valido) {
            redisTemplate.delete(llave); // un solo uso
        } else {
            redisTemplate.opsForHash().increment(llave, CAMPO_INTENTOS, 1);
        }
        return valido;
    }

    private String llave(OtpProposito proposito, UUID usuarioId) {
        return "otp:" + proposito.name().toLowerCase() + ":" + usuarioId;
    }

    private String generarCodigoNumerico() {
        StringBuilder sb = new StringBuilder(properties.getLongitud());
        for (int i = 0; i < properties.getLongitud(); i++) {
            sb.append(secureRandom.nextInt(10));
        }
        return sb.toString();
    }

    private String hash(String valor) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] resultado = digest.digest(valor.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(resultado);
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }
}
