type Listener = () => void;

/**
 * Bus mínimo para que el interceptor de axios (fuera de React) notifique
 * "la sesión expiró" sin importar React Router. El router se suscribe y
 * decide cómo navegar; así infraestructura no depende de la capa de Vista.
 */
const listeners = new Set<Listener>();

export function emitirSesionExpirada(): void {
  for (const listener of listeners) listener();
}

export function suscribirSesionExpirada(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
