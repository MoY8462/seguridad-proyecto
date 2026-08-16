import type { RegistroBaseInput, RegistroBaseResultado } from '../entities/RegistroBase';
import type { VerificarOtpInput, VerificarOtpResultado } from '../entities/Otp';
import type { LoginInput, LoginResultado } from '../entities/Login';
import type { Sesion } from '../entities/Sesion';

export interface IAuthRepository {
  registrar(input: RegistroBaseInput): Promise<RegistroBaseResultado>;
  verificarOtp(input: VerificarOtpInput): Promise<VerificarOtpResultado>;
  iniciarSesion(input: LoginInput): Promise<LoginResultado>;
  renovarSesion(): Promise<Sesion>;
  cerrarSesion(): Promise<void>;
}
