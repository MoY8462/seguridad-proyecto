import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '@/view/layouts/AuthLayout';
import { Button } from '@/shared/components/ui/Button';
import { Kicker } from '@/shared/components/ui/Kicker';
import { RUTAS } from '@/router/rutas';

const SEGUNDOS_ANTES_DE_REDIRIGIR = 4;

export function SesionExpirada() {
  const navigate = useNavigate();

  useEffect(() => {
    const temporizador = setTimeout(() => navigate(RUTAS.login, { replace: true }), SEGUNDOS_ANTES_DE_REDIRIGIR * 1000);
    return () => clearTimeout(temporizador);
  }, [navigate]);

  return (
    <AuthLayout>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-primary-600" aria-hidden="true" />
          <Kicker>Sesión finalizada</Kicker>
        </div>
        <h2 className="font-heading text-2xl text-slate-900">Cerramos tu sesión por seguridad</h2>
        <p className="max-w-[44ch] text-[15px] text-slate-700">
          Pasó un tiempo sin actividad. Te llevamos al inicio de sesión para que vuelvas a entrar; tus datos
          quedaron guardados.
        </p>
        <hr className="border-t-2 border-slate-200" />
        <Button onClick={() => navigate(RUTAS.login, { replace: true })} className="w-fit">
          Ir ahora
        </Button>
      </div>
    </AuthLayout>
  );
}
