import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import type { Rol } from '@/domain/entities/Rol';
import { useSesionViewModel } from '@/viewmodel/useSesionViewModel';
import { RUTAS, rutaDashboardParaRol } from './rutas';

interface Props {
  children: ReactNode;
  rolesPermitidos?: Rol[];
}

/**
 * `rolesPermitidos` es solo una conveniencia de navegación (evita mostrar
 * el dashboard equivocado): la autorización real de cada request la sigue
 * validando el backend, nunca el rol leído en el frontend.
 */
export function ProtectedRoute({ children, rolesPermitidos }: Props) {
  const { sesion, estaAutenticado } = useSesionViewModel();
  const location = useLocation();

  if (!estaAutenticado || !sesion) {
    return <Navigate to={RUTAS.login} replace state={{ desde: location.pathname }} />;
  }

  if (rolesPermitidos && !rolesPermitidos.includes(sesion.usuario.rol)) {
    return <Navigate to={rutaDashboardParaRol(sesion.usuario.rol)} replace />;
  }

  return <>{children}</>;
}
