/**
 * Formato de error estándar del backend (RFC 7807). `[key: string]: unknown`
 * permite campos de extensión propios del dominio (p. ej. `requiresCaptcha`)
 * sin perder el tipado del resto de la interfaz.
 */
export interface ProblemDetails {
  type?: string;
  title: string;
  status: number;
  detail?: string;
  instance?: string;
  [key: string]: unknown;
}
