import { DashboardLayout } from '@/view/layouts/DashboardLayout';
import { Card } from '@/shared/components/ui/Card';
import { Kicker } from '@/shared/components/ui/Kicker';
import { ErrorBanner } from '@/shared/components/ErrorBanner';
import { usePerfilViewModel } from '@/viewmodel/usePerfilViewModel';
import type { PerfilAdministrador } from '@/domain/entities/Perfil';

export function DashboardAdministrador() {
  const { perfil, cargando, errorMensaje } = usePerfilViewModel();

  let perfilAdmin: PerfilAdministrador | null = null;
  if (perfil && perfil.rol === 'ADMINISTRADOR') {
    perfilAdmin = perfil;
  }

  return (
    <DashboardLayout titulo="Panel de administración">
      <div className="flex flex-col gap-8">
        {perfilAdmin && (
          <div>
            <h3 className="font-heading text-lg text-slate-900">Hola, {perfilAdmin.nombre}</h3>
            <p className="mt-1 text-sm text-slate-500">{perfilAdmin.departamento}</p>
          </div>
        )}

        <Card>
          <Kicker>Mi perfil</Kicker>
          {cargando && <p className="mt-3 text-sm text-slate-500">Cargando…</p>}
          <ErrorBanner mensaje={errorMensaje} />
          {perfilAdmin && (
            <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-slate-500">Nombre</dt>
                <dd className="font-medium text-slate-900">{perfilAdmin.nombre}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Teléfono</dt>
                <dd className="font-medium text-slate-900">{perfilAdmin.telefono}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Nivel de permisos</dt>
                <dd className="font-medium text-slate-900">{perfilAdmin.nivelPermisos}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Departamento</dt>
                <dd className="font-medium text-slate-900">{perfilAdmin.departamento}</dd>
              </div>
            </dl>
          )}
        </Card>

        <p className="text-xs text-slate-400">
          Las métricas de usuarios activos, cédulas por validar y la auditoría de accesos aún no están disponibles:
          el backend todavía no expone esa información.
        </p>
      </div>
    </DashboardLayout>
  );
}
