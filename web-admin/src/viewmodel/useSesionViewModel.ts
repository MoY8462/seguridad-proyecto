import { useCallback, useSyncExternalStore } from 'react';
import { useMutation } from '@tanstack/react-query';
import { cerrarSesion as cerrarSesionUseCase } from '@/domain/usecases/cerrarSesion';
import { authRepository, tokenStorage } from '@/infrastructure/container';

/**
 * ViewModel global de sesión: expone reactivamente la sesión vigente
 * (leída de la memoria en TokenStorage) y el caso de uso de logout. Lo
 * consumen ProtectedRoute, PublicOnlyRoute y el botón "Cerrar sesión" de
 * cualquier dashboard.
 */
export function useSesionViewModel() {
  const suscribir = useCallback((listener: () => void) => tokenStorage.suscribir(listener), []);
  const obtenerSnapshot = useCallback(() => tokenStorage.obtenerSesion(), []);
  const sesion = useSyncExternalStore(suscribir, obtenerSnapshot, obtenerSnapshot);

  const cerrarSesionMutation = useMutation({
    mutationFn: () => cerrarSesionUseCase({ authRepository, tokenStorage }),
  });

  return {
    sesion,
    estaAutenticado: sesion !== null,
    cerrarSesion: cerrarSesionMutation.mutateAsync,
    cerrandoSesion: cerrarSesionMutation.isPending,
  };
}
