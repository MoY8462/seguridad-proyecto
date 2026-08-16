package com.clinica.perfil.repository;

import com.clinica.perfil.entity.PerfilPaciente;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface PerfilPacienteRepository extends JpaRepository<PerfilPaciente, UUID> {
}
