import { useEffect, useState } from 'react';
import { renovarSesion as renovarSesionUseCase } from '@/domain/usecases/renovarSesion';
import { authRepository, tokenStorage } from '@/infrastructure/container';

/**
 * Al montar la app, intenta un refresh silencioso apoyado en la cookie
 * httpOnly del refresh token, para recuperar el access token en memoria
 * tras un reload de página. Si falla (no había sesión previa), las rutas
 * protegidas se encargan de redirigir a /login.
 */
export function useBootstrapSesionViewModel() {
  const [listo, setListo] = useState(false);

  useEffect(() => {
    let activo = true;
    renovarSesionUseCase({ authRepository, tokenStorage })
      .catch(() => {
        // Sin sesión previa válida: comportamiento esperado en primera visita.
      })
      .finally(() => {
        if (activo) setListo(true);
      });
    return () => {
      activo = false;
    };
  }, []);

  return { listo };
}
