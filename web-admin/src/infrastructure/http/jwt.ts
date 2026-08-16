interface CargaUtilJwt {
  sub: string;
  email: string;
  rol: string;
  exp: number;
  [key: string]: unknown;
}

/**
 * Decodifica (sin verificar firma, eso ya lo hizo el backend) el payload de
 * un JWT para leer el rol embebido y usarlo únicamente para decidir la
 * navegación post-login. Nunca se usa para autorizar acciones en el
 * frontend.
 */
export function decodificarJwt(token: string): CargaUtilJwt {
  const payloadBase64 = token.split('.')[1];
  if (!payloadBase64) {
    throw new Error('El access token recibido no tiene el formato JWT esperado.');
  }
  const normalizado = payloadBase64.replace(/-/g, '+').replace(/_/g, '/');
  const json = atob(normalizado);
  return JSON.parse(json) as CargaUtilJwt;
}
