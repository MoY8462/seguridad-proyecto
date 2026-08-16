package com.clinica.perfil.repository;

import com.clinica.perfil.entity.DispositivoIot;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface DispositivoIotRepository extends JpaRepository<DispositivoIot, UUID> {

    List<DispositivoIot> findByUsuarioId(UUID usuarioId);

    boolean existsByIdentificador(String identificador);
}
