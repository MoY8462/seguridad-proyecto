import type { Usuario } from './Usuario';

/**
 * El access token vive solo en memoria (ver ITokenStorage). El rol viaja
 * embebido en el JWT y se usa exclusivamente para decidir hacia dónde
 * navegar tras el login — la autorización real la valida el backend en
 * cada request.
 */
export interface Sesion {
  accessToken: string;
  accessTokenExpiraEn: number;
  usuario: Usuario;
}
