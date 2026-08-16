import type { Rol } from '@/domain/entities/Rol';

export const RUTAS = {
  bienvenida: '/',
  login: '/login',
  loginVerificarOtp: '/login/verificar-otp',
  registro: '/registro',
  registroVerificarOtp: '/registro/verificar-otp',
  registroCompletarPerfil: '/registro/completar-perfil',
  registroExito: '/registro/exito',
  cuentaBloqueada: '/cuenta-bloqueada',
  sesionExpirada: '/sesion-expirada',
  paciente: '/paciente',
  clinico: '/clinico',
  administrador: '/administrador',
} as const;

export function rutaDashboardParaRol(rol: Rol): string {
  switch (rol) {
    case 'PACIENTE':
      return RUTAS.paciente;
    case 'MEDICO':
    case 'ENFERMERA':
      return RUTAS.clinico;
    case 'ADMINISTRADOR':
      return RUTAS.administrador;
  }
}
