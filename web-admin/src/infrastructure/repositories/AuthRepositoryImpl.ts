import type { IAuthRepository } from '@/domain/ports/IAuthRepository';
import type { RegistroBaseInput, RegistroBaseResultado } from '@/domain/entities/RegistroBase';
import type { VerificarOtpInput, VerificarOtpResultado } from '@/domain/entities/Otp';
import type { LoginInput, LoginResultado } from '@/domain/entities/Login';
import type { Sesion } from '@/domain/entities/Sesion';
import { httpClient } from '../http/httpClient';
import { mapearRespuestaSesion } from '../http/mapSesion';

interface RegistroResponseBackend {
  usuarioId: string;
  correo: string;
  rol: RegistroBaseResultado['rol'];
  otpExpiraEn: number;
}

interface LoginResponseBackend {
  usuarioId: string;
  requiereCaptcha: boolean;
  otpEnviado: boolean;
  otpExpiraEn: number;
}

export class AuthRepositoryImpl implements IAuthRepository {
  async registrar(input: RegistroBaseInput): Promise<RegistroBaseResultado> {
    // El dominio usa `email` de forma consistente con el resto de entidades;
    // el backend usa `correo`. La traducción vive aquí, en el límite de
    // infraestructura, tanto en la petición como en la respuesta.
    const { data } = await httpClient.post<RegistroResponseBackend>('/api/auth/register', {
      nombre: input.nombre,
      apellidos: input.apellidos,
      correo: input.email,
      password: input.password,
      rol: input.rol,
      captchaToken: input.captchaToken,
    });
    return { usuarioId: data.usuarioId, email: data.correo, rol: data.rol, otpExpiraEn: data.otpExpiraEn };
  }

  async verificarOtp(input: VerificarOtpInput): Promise<VerificarOtpResultado> {
    // tokens es null cuando proposito='registro' (el backend solo verifica el
    // correo); solo viene poblado en 'login'.
    const { data } = await httpClient.post<{ tokens: { accessToken: string } | null }>(
      '/api/auth/verify-otp',
      input,
    );
    return { sesion: data.tokens ? mapearRespuestaSesion(data.tokens) : null };
  }

  async iniciarSesion(input: LoginInput): Promise<LoginResultado> {
    // El backend no devuelve el correo en /api/auth/login (solo lo usa para
    // buscar al usuario); ya lo tenemos en `input`, así que lo reinyectamos
    // aquí en vez de depender de un campo que el backend nunca manda.
    const { data } = await httpClient.post<LoginResponseBackend>('/api/auth/login', {
      correo: input.email,
      password: input.password,
      captchaToken: input.captchaToken,
    });
    return { usuarioId: data.usuarioId, email: input.email, otpExpiraEn: data.otpExpiraEn };
  }

  async renovarSesion(): Promise<Sesion> {
    const { data } = await httpClient.post<{ accessToken: string }>('/api/auth/refresh');
    return mapearRespuestaSesion(data);
  }

  async cerrarSesion(): Promise<void> {
    await httpClient.post('/api/auth/logout');
  }
}
