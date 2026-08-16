import type { Rol } from './Rol';

export interface Usuario {
  id: string;
  email: string;
  rol: Rol;
}
