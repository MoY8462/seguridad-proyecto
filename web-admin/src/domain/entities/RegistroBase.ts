import type { Rol } from './Rol';

export interface RegistroBaseInput {
  nombre: string;
  apellidos: string;
  email: string;
  password: string;
  rol: Rol;
  captchaToken: string;
}

export interface RegistroBaseResultado {
  usuarioId: string;
  email: string;
  rol: Rol;
  otpExpiraEn: number;
}
