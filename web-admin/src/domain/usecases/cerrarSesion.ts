import type { IAuthRepository } from '../ports/IAuthRepository';
import type { ITokenStorage } from '../ports/ITokenStorage';

export interface CerrarSesionDeps {
  authRepository: IAuthRepository;
  tokenStorage: ITokenStorage;
}

export async function cerrarSesion(deps: CerrarSesionDeps): Promise<void> {
  try {
    await deps.authRepository.cerrarSesion();
  } finally {
    deps.tokenStorage.limpiarSesion();
  }
}
