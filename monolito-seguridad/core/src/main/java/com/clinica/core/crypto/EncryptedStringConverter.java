package com.clinica.core.crypto;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;
import org.springframework.stereotype.Component;

/**
 * AttributeConverter JPA reutilizable para cifrar/descifrar campos String como
 * bytea con AES-256-GCM. Se aplica explícitamente con {@code @Convert(converter = EncryptedStringConverter.class)}
 * en las columnas sensibles de :perfil (nunca autoApply, para no cifrar por accidente).
 *
 * Para que Hibernate inyecte este bean gestionado por Spring (y no instancie uno
 * "pelón" con new), cada EntityManagerFactory debe registrar el SpringBeanContainer
 * (ver AppJpaConfig en :app).
 */
@Converter
@Component
public class EncryptedStringConverter implements AttributeConverter<String, byte[]> {

    private final AttributeEncryptionService encryptionService;

    public EncryptedStringConverter(AttributeEncryptionService encryptionService) {
        this.encryptionService = encryptionService;
    }

    @Override
    public byte[] convertToDatabaseColumn(String attribute) {
        return encryptionService.encrypt(attribute);
    }

    @Override
    public String convertToEntityAttribute(byte[] dbData) {
        return encryptionService.decrypt(dbData);
    }
}
