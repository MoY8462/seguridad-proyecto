import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { suscribirSesionExpirada } from '@/infrastructure/http/sessionEvents';
import { RUTAS } from './rutas';

/**
 * Traduce el evento de infraestructura (emitido por el interceptor de
 * axios cuando el refresh falla) en una navegación de React Router, sin
 * que infraestructura conozca el router.
 */
export function SessionExpiredListener() {
  const navigate = useNavigate();

  useEffect(() => suscribirSesionExpirada(() => navigate(RUTAS.sesionExpirada)), [navigate]);

  return null;
}
