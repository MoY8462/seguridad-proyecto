import type { Sesion } from './Sesion';

export type PropositoOtp = 'registro' | 'login';

export interface VerificarOtpInput {
  usuarioId: string;
  codigo: string;
  proposito: PropositoOtp;
}

export interface VerificarOtpResultado {
  // null cuando proposito='registro': el backend solo marca el correo como
  // verificado y no emite tokens (el usuario debe iniciar sesión aparte).
  sesion: Sesion | null;
}
