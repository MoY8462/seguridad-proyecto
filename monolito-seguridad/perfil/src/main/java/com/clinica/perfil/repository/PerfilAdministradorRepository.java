package com.clinica.perfil.repository;

import com.clinica.perfil.entity.PerfilAdministrador;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface PerfilAdministradorRepository extends JpaRepository<PerfilAdministrador, UUID> {
}
