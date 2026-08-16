import { Link } from 'react-router-dom';
import { AuthLayout } from '@/view/layouts/AuthLayout';
import { Button } from '@/shared/components/ui/Button';
import { useRegistroViewModel } from '@/viewmodel/useRegistroViewModel';
import { RUTAS } from '@/router/rutas';

export function RegistroExito() {
  const { datosPendientes } = useRegistroViewModel();

  return (
    <AuthLayout>
      <div className="flex flex-col gap-4">
        <span className="h-11 w-11 rounded-md bg-primary-600" aria-hidden="true" />
        <h2 className="font-heading text-2xl text-slate-900">Tu cuenta quedó registrada</h2>
        <p className="max-w-[44ch] text-[15px] text-slate-700">
          Ya puedes iniciar sesión con tu correo y contraseña. Te pediremos un código de verificación cada vez que
          entres.
        </p>
        <hr className="border-t-2 border-slate-200" />
        {datosPendientes && (
          <>
            <dl className="flex flex-col gap-2 text-sm text-slate-700">
              <div className="flex gap-2">
                <dt className="text-slate-500">Perfil:</dt>
                <dd className="font-medium text-slate-900">{datosPendientes.rol}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-slate-500">Correo:</dt>
                <dd className="font-medium text-slate-900">{datosPendientes.email}</dd>
              </div>
            </dl>
            <hr className="border-t-2 border-slate-200" />
          </>
        )}
        <Link to={RUTAS.login}>
          <Button className="w-fit">Ir a iniciar sesión</Button>
        </Link>
      </div>
    </AuthLayout>
  );
}
