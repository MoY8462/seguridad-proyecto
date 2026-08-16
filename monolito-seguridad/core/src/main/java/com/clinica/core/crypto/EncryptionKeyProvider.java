package com.clinica.core.crypto;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.util.Base64;

/**
 * Carga la KEK (Key Encryption Key) AES-256 desde la variable de entorno
 * ENCRYPTION_KEK (Base64, 32 bytes) — nunca desde application.yml versionado.
 */
@Component
public class EncryptionKeyProvider {

    private final SecretKey key;

    public EncryptionKeyProvider(@Value("${security.encryption.kek:}") String kekBase64) {
        if (kekBase64 == null || kekBase64.isBlank()) {
            throw new IllegalStateException(
                    "La variable de entorno ENCRYPTION_KEK no está configurada. " +
                    "Debe contener una llave AES-256 (32 bytes) codificada en Base64.");
        }
        byte[] decoded;
        try {
            decoded = Base64.getDecoder().decode(kekBase64);
        } catch (IllegalArgumentException e) {
            throw new IllegalStateException("ENCRYPTION_KEK no es un Base64 válido", e);
        }
        if (decoded.length != 32) {
            throw new IllegalStateException(
                    "ENCRYPTION_KEK debe decodificar a exactamente 32 bytes (AES-256), se recibieron "
                            + decoded.length);
        }
        this.key = new SecretKeySpec(decoded, "AES");
    }

    public SecretKey getKey() {
        return key;
    }
}
