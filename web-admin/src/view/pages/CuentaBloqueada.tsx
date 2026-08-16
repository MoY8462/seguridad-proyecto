import { Link } from 'react-router-dom';
import { AuthLayout } from '@/view/layouts/AuthLayout';
import { Button } from '@/shared/components/ui/Button';
import { RUTAS } from '@/router/rutas';

export function CuentaBloqueada() {
  return (
    <AuthLayout>
      <div className="flex flex-col gap-4">
        <span className="h-11 w-11 rounded-md bg-red-600" aria-hidden="true" />
        <h2 className="font-heading text-2xl text-slate-900">Pausamos el acceso a esta cuenta</h2>
        <p className="max-w-[46ch] text-[15px] text-slate-700">
          Hubo demasiados intentos de inicio de sesión seguidos. Por tu seguridad, espera unos minutos antes de
          volver a intentarlo.
        </p>
        <hr className="border-t-2 border-slate-200" />
        <Link to={RUTAS.login}>
          <Button variante="secondary" className="w-fit">
            Volver al inicio de sesión
          </Button>
        </Link>
      </div>
    </AuthLayout>
  );
}
