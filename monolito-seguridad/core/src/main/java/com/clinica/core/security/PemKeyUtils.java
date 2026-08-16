package com.clinica.core.security;

import java.security.KeyFactory;
import java.security.NoSuchAlgorithmException;
import java.security.interfaces.RSAPrivateKey;
import java.security.interfaces.RSAPublicKey;
import java.security.spec.InvalidKeySpecException;
import java.security.spec.PKCS8EncodedKeySpec;
import java.security.spec.X509EncodedKeySpec;
import java.util.Base64;

/**
 * Utilidad compartida para parsear llaves RSA en formato PEM (PKCS#8 para la
 * privada, X.509 para la pública) recibidas como texto desde variables de entorno.
 */
public final class PemKeyUtils {

    private PemKeyUtils() {
    }

    public static RSAPublicKey parsePublicKey(String pem) {
        try {
            byte[] der = decode(pem, "PUBLIC KEY");
            KeyFactory kf = KeyFactory.getInstance("RSA");
            return (RSAPublicKey) kf.generatePublic(new X509EncodedKeySpec(der));
        } catch (NoSuchAlgorithmException | InvalidKeySpecException e) {
            throw new IllegalStateException("No se pudo parsear la llave pública RSA (JWT_PUBLIC_KEY)", e);
        }
    }

    public static RSAPrivateKey parsePrivateKey(String pem) {
        try {
            byte[] der = decode(pem, "PRIVATE KEY");
            KeyFactory kf = KeyFactory.getInstance("RSA");
            return (RSAPrivateKey) kf.generatePrivate(new PKCS8EncodedKeySpec(der));
        } catch (NoSuchAlgorithmException | InvalidKeySpecException e) {
            throw new IllegalStateException("No se pudo parsear la llave privada RSA (JWT_PRIVATE_KEY)", e);
        }
    }

    private static byte[] decode(String pem, String tipo) {
        if (pem == null || pem.isBlank()) {
            throw new IllegalStateException("La llave PEM para '" + tipo + "' no está configurada");
        }
        String limpio = pem
                .replace("-----BEGIN " + tipo + "-----", "")
                .replace("-----END " + tipo + "-----", "")
                .replace("\\n", "") // soporta PEM en una sola línea con \n literales (típico en .env)
                .replaceAll("\\s", "");
        return Base64.getDecoder().decode(limpio);
    }
}
