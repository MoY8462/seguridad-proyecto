package com.clinica.core.security;

import java.time.Instant;
import java.util.UUID;

/**
 * Identidad ya resuelta y validada a partir del JWT. Este es el único objeto
 * que :perfil recibe para saber "quién" hace la petición — nunca consulta a
 * :identidad directamente.
 */
public record AuthenticatedUser(UUID usuarioId, String rol, String jti, Instant expiraEn) {
}
