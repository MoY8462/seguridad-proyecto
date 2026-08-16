import type { ITokenStorage } from '@/domain/ports/ITokenStorage';
import type { Sesion } from '@/domain/entities/Sesion';

type Listener = (sesion: Sesion | null) => void;

/**
 * El access token vive únicamente en una variable de módulo (memoria del
 * proceso JS), nunca en localStorage/sessionStorage: dado que el token da
 * acceso a datos de salud, persistirlo en almacenamiento accesible por
 * script alguno lo expondría a robo vía XSS. Se pierde al recargar la
 * página a propósito — por eso `renovarSesion` se ejecuta al montar la app.
 *
 * Supuesto de infraestructura: el refresh token vive en una cookie
 * `httpOnly` que el backend gestiona y que este módulo nunca lee ni
 * escribe directamente (viaja solo mediante `withCredentials` en las
 * peticiones a `/api/auth/refresh`). Si el backend todavía no expone el
 * refresh token de esa forma, este es el punto exacto que debe migrarse
 * antes de producción.
 */
let sesionActual: Sesion | null = null;
const listeners = new Set<Listener>();

function notificar(): void {
  for (const listener of listeners) listener(sesionActual);
}

export class TokenStorage implements ITokenStorage {
  obtenerSesion(): Sesion | null {
    return sesionActual;
  }

  guardarSesion(sesion: Sesion): void {
    sesionActual = sesion;
    notificar();
  }

  limpiarSesion(): void {
    sesionActual = null;
    notificar();
  }

  suscribir(listener: Listener): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }
}

export const tokenStorage = new TokenStorage();
