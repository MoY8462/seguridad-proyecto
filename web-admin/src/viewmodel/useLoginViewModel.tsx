import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { useMutation } from '@tanstack/react-query';
import type { Rol } from '@/domain/entities/Rol';
import type { LoginInput } from '@/domain/entities/Login';
import { iniciarSesion } from '@/domain/usecases/iniciarSesion';
import { verificarOtp as verificarOtpUseCase } from '@/domain/usecases/verificarOtp';
import { requiereCaptcha as esRequiereCaptcha, esCuentaBloqueada } from '@/domain/entities/ApiError';
import { authRepository, tokenStorage } from '@/infrastructure/container';
import { mensajeDeError } from '@/shared/utils/mensajesError';

const MAX_INTENTOS_OTP = 5;

export type PasoLogin = 'credenciales' | 'verificar-otp';

interface DatosLoginPendiente {
  usuarioId: string;
  email: string;
  otpExpiraEn: number;
}

interface EstadoLoginViewModel {
  paso: PasoLogin;
  datosPendientes: DatosLoginPendiente | null;
  errorMensaje: string | null;
  requiereCaptcha: boolean;
  cuentaBloqueada: boolean;
  intentosRestantesOtp: number;
  rolAutenticado: Rol | null;
  enviandoCredenciales: boolean;
  verificandoOtp: boolean;
  enviarCredenciales: (input: LoginInput) => Promise<void>;
  verificarCodigoOtp: (codigo: string) => Promise<void>;
  reiniciar: () => void;
}

const LoginContext = createContext<EstadoLoginViewModel | null>(null);

export function LoginProvider({ children }: { children: ReactNode }) {
  const [paso, setPaso] = useState<PasoLogin>('credenciales');
  const [datosPendientes, setDatosPendientes] = useState<DatosLoginPendiente | null>(null);
  const [errorMensaje, setErrorMensaje] = useState<string | null>(null);
  const [requiereCaptcha, setRequiereCaptcha] = useState(false);
  const [cuentaBloqueada, setCuentaBloqueada] = useState(false);
  const [intentosRestantesOtp, setIntentosRestantesOtp] = useState(MAX_INTENTOS_OTP);
  const [rolAutenticado, setRolAutenticado] = useState<Rol | null>(null);

  const loginMutation = useMutation({
    mutationFn: (input: LoginInput) => iniciarSesion(authRepository, input),
  });

  const verificarOtpMutation = useMutation({
    mutationFn: (codigo: string) => {
      if (!datosPendientes) {
        return Promise.reject(new Error('No hay un inicio de sesión en curso.'));
      }
      return verificarOtpUseCase(
        { authRepository, tokenStorage },
        { usuarioId: datosPendientes.usuarioId, codigo, proposito: 'login' },
      );
    },
  });

  const enviarCredenciales = useCallback(
    async (input: LoginInput) => {
      setErrorMensaje(null);
      try {
        const resultado = await loginMutation.mutateAsync(input);
        setDatosPendientes({
          usuarioId: resultado.usuarioId,
          email: resultado.email,
          otpExpiraEn: resultado.otpExpiraEn,
        });
        setRequiereCaptcha(false);
        setIntentosRestantesOtp(MAX_INTENTOS_OTP);
        setPaso('verificar-otp');
      } catch (error) {
        if (esCuentaBloqueada(error)) {
          setCuentaBloqueada(true);
          return;
        }
        setRequiereCaptcha(esRequiereCaptcha(error));
        setErrorMensaje(mensajeDeError(error));
      }
    },
    [loginMutation],
  );

  const verificarCodigoOtp = useCallback(
    async (codigo: string) => {
      setErrorMensaje(null);
      try {
        const resultado = await verificarOtpMutation.mutateAsync(codigo);
        if (!resultado.sesion) {
          throw new Error('El servidor no devolvió una sesión tras verificar el código.');
        }
        setRolAutenticado(resultado.sesion.usuario.rol);
      } catch (error) {
        if (esCuentaBloqueada(error)) {
          setCuentaBloqueada(true);
          return;
        }
        const restantes = intentosRestantesOtp - 1;
        if (restantes <= 0) {
          setDatosPendientes(null);
          setIntentosRestantesOtp(MAX_INTENTOS_OTP);
          setErrorMensaje('Agotaste los intentos permitidos para el código. Inicia sesión nuevamente.');
          setPaso('credenciales');
          return;
        }
        setIntentosRestantesOtp(restantes);
        setErrorMensaje(mensajeDeError(error));
      }
    },
    [verificarOtpMutation, intentosRestantesOtp],
  );

  const reiniciar = useCallback(() => {
    setDatosPendientes(null);
    setErrorMensaje(null);
    setRequiereCaptcha(false);
    setCuentaBloqueada(false);
    setIntentosRestantesOtp(MAX_INTENTOS_OTP);
    setRolAutenticado(null);
    setPaso('credenciales');
  }, []);

  const valor = useMemo<EstadoLoginViewModel>(
    () => ({
      paso,
      datosPendientes,
      errorMensaje,
      requiereCaptcha,
      cuentaBloqueada,
      intentosRestantesOtp,
      rolAutenticado,
      enviandoCredenciales: loginMutation.isPending,
      verificandoOtp: verificarOtpMutation.isPending,
      enviarCredenciales,
      verificarCodigoOtp,
      reiniciar,
    }),
    [
      paso,
      datosPendientes,
      errorMensaje,
      requiereCaptcha,
      cuentaBloqueada,
      intentosRestantesOtp,
      rolAutenticado,
      loginMutation.isPending,
      verificarOtpMutation.isPending,
      enviarCredenciales,
      verificarCodigoOtp,
      reiniciar,
    ],
  );

  return <LoginContext.Provider value={valor}>{children}</LoginContext.Provider>;
}

export function useLoginViewModel(): EstadoLoginViewModel {
  const contexto = useContext(LoginContext);
  if (!contexto) {
    throw new Error('useLoginViewModel debe usarse dentro de <LoginProvider>.');
  }
  return contexto;
}
