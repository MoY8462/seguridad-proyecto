import { useQuery } from '@tanstack/react-query';
import type { Perfil } from '@/domain/entities/Perfil';
import { obtenerPerfilActual } from '@/domain/usecases/obtenerPerfilActual';
import { perfilRepository } from '@/infrastructure/container';
import { mensajeDeError } from '@/shared/utils/mensajesError';

/**
 * ViewModel para los dashboards: trae el perfil del usuario autenticado
 * (GET /api/perfil/me) vía TanStack Query.
 */
export function usePerfilViewModel() {
  const query = useQuery<Perfil>({
    queryKey: ['perfil-actual'],
    queryFn: () => obtenerPerfilActual(perfilRepository),
  });

  return {
    perfil: query.data ?? null,
    cargando: query.isLoading,
    errorMensaje: query.error ? mensajeDeError(query.error) : null,
    refrescar: query.refetch,
  };
}
