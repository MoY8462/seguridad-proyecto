import type { IAuthRepository } from '../ports/IAuthRepository';
import type { ITokenStorage } from '../ports/ITokenStorage';
import type { VerificarOtpInput, VerificarOtpResultado } from '../entities/Otp';

export interface VerificarOtpDeps {
  authRepository: IAuthRepository;
  tokenStorage: ITokenStorage;
}

export async function verificarOtp(
  deps: VerificarOtpDeps,
  input: VerificarOtpInput,
): Promise<VerificarOtpResultado> {
  const resultado = await deps.authRepository.verificarOtp(input);
  if (resultado.sesion) {
    deps.tokenStorage.guardarSesion(resultado.sesion);
  }
  return resultado;
}
