import type { IAuthRepository } from '../ports/IAuthRepository';
import type { ITokenStorage } from '../ports/ITokenStorage';
import type { Sesion } from '../entities/Sesion';

export interface RenovarSesionDeps {
  authRepository: IAuthRepository;
  tokenStorage: ITokenStorage;
}

export async function renovarSesion(deps: RenovarSesionDeps): Promise<Sesion> {
  const sesion = await deps.authRepository.renovarSesion();
  deps.tokenStorage.guardarSesion(sesion);
  return sesion;
}
