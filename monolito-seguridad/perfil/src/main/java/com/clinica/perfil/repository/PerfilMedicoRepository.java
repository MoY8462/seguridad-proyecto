package com.clinica.perfil.repository;

import com.clinica.perfil.entity.PerfilMedico;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface PerfilMedicoRepository extends JpaRepository<PerfilMedico, UUID> {
}
