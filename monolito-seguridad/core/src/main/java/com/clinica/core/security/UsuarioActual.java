package com.clinica.core.security;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * Inyecta el {@link AuthenticatedUser} resuelto desde el JWT en un parámetro de controlador.
 * Forma en que :perfil obtiene usuario_id/rol sin depender de :identidad.
 */
@Target(ElementType.PARAMETER)
@Retention(RetentionPolicy.RUNTIME)
public @interface UsuarioActual {
}
