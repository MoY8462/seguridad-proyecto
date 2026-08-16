import type { IPerfilRepository } from '../ports/IPerfilRepository';
import type { CompletarPerfilInput, Perfil } from '../entities/Perfil';

export function completarPerfilPorRol(
  perfilRepository: IPerfilRepository,
  input: CompletarPerfilInput,
): Promise<Perfil> {
  return perfilRepository.completarPerfil(input);
}
