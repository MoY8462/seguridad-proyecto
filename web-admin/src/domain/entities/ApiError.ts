import type { ProblemDetails } from './ProblemDetails';

/**
 * Envuelve una respuesta de error RFC 7807 como excepción de dominio. Las
 * Vistas deben mostrar `problemDetails.detail`, nunca campos técnicos.
 */
export class ApiError extends Error {
  readonly problemDetails: ProblemDetails;

  constructor(problemDetails: ProblemDetails) {
    super(problemDetails.detail ?? problemDetails.title);
    this.name = 'ApiError';
    this.problemDetails = problemDetails;
  }
}

export function esApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export function requiereCaptcha(error: unknown): boolean {
  return esApiError(error) && error.problemDetails.requiresCaptcha === true;
}

export function esCuentaBloqueada(error: unknown): boolean {
  return esApiError(error) && error.problemDetails.status === 423;
}
