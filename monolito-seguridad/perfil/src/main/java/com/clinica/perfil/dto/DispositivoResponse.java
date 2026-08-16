package com.clinica.perfil.dto;

import java.time.Instant;
import java.util.UUID;

public record DispositivoResponse(UUID id, String tipo, String identificador, boolean activo,
                                   Instant fechaVinculacion) {
}
