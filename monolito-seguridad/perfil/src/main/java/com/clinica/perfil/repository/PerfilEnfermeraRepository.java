package com.clinica.perfil.repository;

import com.clinica.perfil.entity.PerfilEnfermera;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface PerfilEnfermeraRepository extends JpaRepository<PerfilEnfermera, UUID> {
}
