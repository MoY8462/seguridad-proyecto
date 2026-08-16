package com.clinica.identidad.repository;

import com.clinica.identidad.entity.Sesion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface SesionRepository extends JpaRepository<Sesion, UUID> {

    Optional<Sesion> findByRefreshTokenHash(String refreshTokenHash);
}
