import { ApiError } from '@/domain/entities/ApiError';

/**
 * Traduce un error de dominio al texto amigable a mostrar en la Vista.
 * Solo expone `problemDetails.detail` (RFC 7807) — nunca stack traces ni
 * campos técnicos.
 */
export function mensajeDeError(
  error: unknown,
  mensajePorDefecto = 'Ocurrió un error inesperado. Inténtalo de nuevo.',
): string {
  if (error instanceof ApiError) {
    return error.problemDetails.detail ?? error.problemDetails.title;
  }
  return mensajePorDefecto;
}
