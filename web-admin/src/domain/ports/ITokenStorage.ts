import type { Sesion } from '../entities/Sesion';

/**
 * El dominio solo conoce esta interfaz. La implementación (memoria, nunca
 * localStorage/sessionStorage) vive en infraestructura.
 */
export interface ITokenStorage {
  obtenerSesion(): Sesion | null;
  guardarSesion(sesion: Sesion): void;
  limpiarSesion(): void;
  suscribir(listener: (sesion: Sesion | null) => void): () => void;
}
