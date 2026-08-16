import type { Sesion } from '@/domain/entities/Sesion';
import { esRolValido } from '@/domain/entities/Rol';
import { decodificarJwt } from './jwt';

interface RespuestaAccessToken {
  accessToken: string;
}

export function mapearRespuestaSesion(data: RespuestaAccessToken): Sesion {
  const payload = decodificarJwt(data.accessToken);

  if (!esRolValido(payload.rol)) {
    throw new Error('El access token no incluye un rol reconocido.');
  }

  return {
    accessToken: data.accessToken,
    accessTokenExpiraEn: payload.exp * 1000,
    usuario: {
      id: payload.sub,
      email: payload.email,
      rol: payload.rol,
    },
  };
}
