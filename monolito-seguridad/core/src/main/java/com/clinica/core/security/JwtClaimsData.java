package com.clinica.core.security;

import java.time.Instant;
import java.util.UUID;

public record JwtClaimsData(UUID usuarioId, String rol, String jti, Instant emitidoEn, Instant expiraEn) {
}
