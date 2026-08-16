import axios, { AxiosHeaders, type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { ApiError } from '@/domain/entities/ApiError';
import type { ProblemDetails } from '@/domain/entities/ProblemDetails';
import { tokenStorage } from '../storage/TokenStorage';
import { mapearRespuestaSesion } from './mapSesion';
import { emitirSesionExpirada } from './sessionEvents';

interface ConfigConReintento extends InternalAxiosRequestConfig {
  _reintentoTrasRefresh?: boolean;
}

const baseURL = import.meta.env.VITE_API_BASE_URL;
const RUTA_REFRESH = '/api/auth/refresh';

export const httpClient = axios.create({
  baseURL,
  // El refresh token viaja como cookie httpOnly gestionada por el backend;
  // withCredentials asegura que se envíe en la petición de refresh.
  withCredentials: true,
});

httpClient.interceptors.request.use((config) => {
  const sesion = tokenStorage.obtenerSesion();
  if (sesion?.accessToken) {
    config.headers.set('Authorization', `Bearer ${sesion.accessToken}`);
  }
  return config;
});

let refrescoEnCurso: Promise<string> | null = null;

async function refrescarAccessToken(): Promise<string> {
  refrescoEnCurso ??= axios
    .post<{ accessToken: string }>(`${baseURL}${RUTA_REFRESH}`, null, { withCredentials: true })
    .then(({ data }) => {
      const sesion = mapearRespuestaSesion(data);
      tokenStorage.guardarSesion(sesion);
      return sesion.accessToken;
    })
    .finally(() => {
      refrescoEnCurso = null;
    });

  return refrescoEnCurso;
}

httpClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ProblemDetails>) => {
    const config = error.config as ConfigConReintento | undefined;
    const esErrorDeAutenticacion = error.response?.status === 401;
    const esLlamadaDeRefresh = config?.url?.includes(RUTA_REFRESH) ?? false;

    if (esErrorDeAutenticacion && config && !config._reintentoTrasRefresh && !esLlamadaDeRefresh) {
      config._reintentoTrasRefresh = true;
      try {
        const nuevoAccessToken = await refrescarAccessToken();
        config.headers = config.headers ?? new AxiosHeaders();
        config.headers.set('Authorization', `Bearer ${nuevoAccessToken}`);
        return await httpClient(config);
      } catch {
        tokenStorage.limpiarSesion();
        emitirSesionExpirada();
        return Promise.reject(
          new ApiError({
            title: 'Sesión expirada',
            status: 401,
            detail: 'Tu sesión ha expirado. Inicia sesión nuevamente.',
          }),
        );
      }
    }

    if (error.response?.data) {
      return Promise.reject(new ApiError(error.response.data));
    }

    return Promise.reject(
      new ApiError({
        title: 'Error de red',
        status: error.response?.status ?? 0,
        detail: 'No se pudo conectar con el servidor. Verifica tu conexión e inténtalo de nuevo.',
      }),
    );
  },
);
