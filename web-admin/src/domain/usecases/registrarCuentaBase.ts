import type { IAuthRepository } from '../ports/IAuthRepository';
import type { RegistroBaseInput, RegistroBaseResultado } from '../entities/RegistroBase';

export function registrarCuentaBase(
  authRepository: IAuthRepository,
  input: RegistroBaseInput,
): Promise<RegistroBaseResultado> {
  return authRepository.registrar(input);
}
