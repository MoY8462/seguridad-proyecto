import type { IPerfilRepository } from '../ports/IPerfilRepository';
import type { Perfil } from '../entities/Perfil';

export function obtenerPerfilActual(perfilRepository: IPerfilRepository): Promise<Perfil> {
  return perfilRepository.obtenerPerfilActual();
}
