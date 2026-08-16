import type { IAuthRepository } from '../ports/IAuthRepository';
import type { LoginInput, LoginResultado } from '../entities/Login';

export function iniciarSesion(
  authRepository: IAuthRepository,
  input: LoginInput,
): Promise<LoginResultado> {
  return authRepository.iniciarSesion(input);
}
