import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useSesionViewModel } from '@/viewmodel/useSesionViewModel';
import { rutaDashboardParaRol } from './rutas';

export function PublicOnlyRoute({ children }: { children: ReactNode }) {
  const { sesion, estaAutenticado } = useSesionViewModel();

  if (estaAutenticado && sesion) {
    return <Navigate to={rutaDashboardParaRol(sesion.usuario.rol)} replace />;
  }

  return <>{children}</>;
}
