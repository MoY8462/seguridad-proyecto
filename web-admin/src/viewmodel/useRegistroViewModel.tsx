import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { useMutation } from '@tanstack/react-query';
import type { Rol } from '@/domain/entities/Rol';
import type { RegistroBaseInput } from '@/domain/entities/RegistroBase';
import type { CompletarPerfilInput, CompletarPerfilInputSinNombre, Perfil } from '@/domain/entities/Perfil';
import { registrarCuentaBase } from '@/domain/usecases/registrarCuentaBase';
import { verificarOtp as verificarOtpUseCase } from '@/domain/usecases/verificarOtp';
import { completarPerfilPorRol } from '@/domain/usecases/completarPerfilPorRol';
import { authRepository, perfilRepository, tokenStorage } from '@/infrastructure/container';
import { mensajeDeError } from '@/shared/utils/mensajesError';

const MAX_INTENTOS_OTP = 5;

export type PasoRegistro = 'datos-base' | 'verificar-otp' | 'completar-perfil' | 'exito';

interface DatosRegistroPendiente {
  usuarioId: string;
  email: string;
  rol: Rol;
  otpExpiraEn: number;
  // Capturado en el paso 1 (backend no lo guarda en `usuarios`); viaja aquí
  // para inyectarse en el body de /api/perfil/completar sin volver a pedirlo.
  nombre: string;
}

interface EstadoRegistroViewModel {
  paso: PasoRegistro;
  datosPendientes: DatosRegistroPendiente | null;
  perfil: Perfil | null;
  errorMensaje: string | null;
  intentosRestantesOtp: number;
  enviandoDatosBase: boolean;
  verificandoOtp: boolean;
  enviandoPerfil: boolean;
  enviarDatosBase: (input: RegistroBaseInput) => Promise<void>;
  verificarCodigoOtp: (codigo: string) => Promise<void>;
  completarPerfil: (input: CompletarPerfilInputSinNombre) => Promise<void>;
  reiniciar: () => void;
}

const RegistroContext = createContext<EstadoRegistroViewModel | null>(null);

export function RegistroProvider({ children }: { children: ReactNode }) {
  const [paso, setPaso] = useState<PasoRegistro>('datos-base');
  const [datosPendientes, setDatosPendientes] = useState<DatosRegistroPendiente | null>(null);
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [errorMensaje, setErrorMensaje] = useState<string | null>(null);
  const [intentosRestantesOtp, setIntentosRestantesOtp] = useState(MAX_INTENTOS_OTP);

  const registrarMutation = useMutation({
    mutationFn: (input: RegistroBaseInput) => registrarCuentaBase(authRepository, input),
  });

  const verificarOtpMutation = useMutation({
    mutationFn: (codigo: string) => {
      if (!datosPendientes) {
        return Promise.reject(new Error('No hay un registro en curso.'));
      }
      return verificarOtpUseCase(
        { authRepository, tokenStorage },
        { usuarioId: datosPendientes.usuarioId, codigo, proposito: 'registro' },
      );
    },
  });

  const completarPerfilMutation = useMutation({
    mutationFn: (input: CompletarPerfilInput) => completarPerfilPorRol(perfilRepository, input),
  });

  const enviarDatosBase = useCallback(
    async (input: RegistroBaseInput) => {
      setErrorMensaje(null);
      try {
        const resultado = await registrarMutation.mutateAsync(input);
        setDatosPendientes({
          usuarioId: resultado.usuarioId,
          email: resultado.email,
          rol: resultado.rol,
          otpExpiraEn: resultado.otpExpiraEn,
          nombre: `${input.nombre} ${input.apellidos}`.trim(),
        });
        setIntentosRestantesOtp(MAX_INTENTOS_OTP);
        setPaso('verificar-otp');
      } catch (error) {
        setErrorMensaje(mensajeDeError(error));
      }
    },
    [registrarMutation],
  );

  const verificarCodigoOtp = useCallback(
    async (codigo: string) => {
      setErrorMensaje(null);
      try {
        await verificarOtpMutation.mutateAsync(codigo);
        setPaso('completar-perfil');
      } catch (error) {
        const restantes = intentosRestantesOtp - 1;
        if (restantes <= 0) {
          setDatosPendientes(null);
          setIntentosRestantesOtp(MAX_INTENTOS_OTP);
          setErrorMensaje('Agotaste los intentos permitidos para el código. Vuelve a intentar el registro.');
          setPaso('datos-base');
          return;
        }
        setIntentosRestantesOtp(restantes);
        setErrorMensaje(mensajeDeError(error));
      }
    },
    [verificarOtpMutation, intentosRestantesOtp],
  );

  const completarPerfil = useCallback(
    async (input: CompletarPerfilInputSinNombre) => {
      if (!datosPendientes) {
        return;
      }
      setErrorMensaje(null);
      try {
        const perfilCreado = await completarPerfilMutation.mutateAsync({ ...input, nombre: datosPendientes.nombre });
        setPerfil(perfilCreado);
        setPaso('exito');
      } catch (error) {
        setErrorMensaje(mensajeDeError(error));
      }
    },
    [completarPerfilMutation, datosPendientes],
  );

  const reiniciar = useCallback(() => {
    setDatosPendientes(null);
    setPerfil(null);
    setErrorMensaje(null);
    setIntentosRestantesOtp(MAX_INTENTOS_OTP);
    setPaso('datos-base');
  }, []);

  const valor = useMemo<EstadoRegistroViewModel>(
    () => ({
      paso,
      datosPendientes,
      perfil,
      errorMensaje,
      intentosRestantesOtp,
      enviandoDatosBase: registrarMutation.isPending,
      verificandoOtp: verificarOtpMutation.isPending,
      enviandoPerfil: completarPerfilMutation.isPending,
      enviarDatosBase,
      verificarCodigoOtp,
      completarPerfil,
      reiniciar,
    }),
    [
      paso,
      datosPendientes,
      perfil,
      errorMensaje,
      intentosRestantesOtp,
      registrarMutation.isPending,
      verificarOtpMutation.isPending,
      completarPerfilMutation.isPending,
      enviarDatosBase,
      verificarCodigoOtp,
      completarPerfil,
      reiniciar,
    ],
  );

  return <RegistroContext.Provider value={valor}>{children}</RegistroContext.Provider>;
}

export function useRegistroViewModel(): EstadoRegistroViewModel {
  const contexto = useContext(RegistroContext);
  if (!contexto) {
    throw new Error('useRegistroViewModel debe usarse dentro de <RegistroProvider>.');
  }
  return contexto;
}
