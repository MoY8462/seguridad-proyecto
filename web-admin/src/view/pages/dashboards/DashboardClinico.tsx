import { DashboardLayout } from '@/view/layouts/DashboardLayout';
import { Card } from '@/shared/components/ui/Card';
import { Kicker } from '@/shared/components/ui/Kicker';
import { ErrorBanner } from '@/shared/components/ErrorBanner';
import { usePerfilViewModel } from '@/viewmodel/usePerfilViewModel';
import type { PerfilMedico, PerfilEnfermera } from '@/domain/entities/Perfil';

export function DashboardClinico() {
  const { perfil, cargando, errorMensaje } = usePerfilViewModel();

  let perfilClinico: PerfilMedico | PerfilEnfermera | null = null;
  if (perfil && (perfil.rol === 'MEDICO' || perfil.rol === 'ENFERMERA')) {
    perfilClinico = perfil;
  }

  return (
    <DashboardLayout titulo="Panel clínico">
      <div className="flex flex-col gap-8">
        {perfilClinico && (
          <div>
            <h3 className="font-heading text-lg text-slate-900">Hola, {perfilClinico.nombre}</h3>
            <p className="mt-1 text-sm text-slate-500">
              {perfilClinico.rol === 'MEDICO' ? perfilClinico.especialidad : perfilClinico.area}
            </p>
          </div>
        )}

        <Card>
          <Kicker>Mi perfil</Kicker>
          {cargando && <p className="mt-3 text-sm text-slate-500">Cargando…</p>}
          <ErrorBanner mensaje={errorMensaje} />
          {perfilClinico && (
            <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-slate-500">Nombre</dt>
                <dd className="font-medium text-slate-900">{perfilClinico.nombre}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Teléfono</dt>
                <dd className="font-medium text-slate-900">{perfilClinico.telefono}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Cédula profesional</dt>
                <dd className="font-medium text-slate-900">{perfilClinico.cedula}</dd>
              </div>
              <div>
                <dt className="text-slate-500">{perfilClinico.rol === 'MEDICO' ? 'Especialidad' : 'Área asignada'}</dt>
                <dd className="font-medium text-slate-900">
                  {perfilClinico.rol === 'MEDICO' ? perfilClinico.especialidad : perfilClinico.area}
                </dd>
              </div>
            </dl>
          )}
        </Card>

        <p className="text-xs text-slate-400">
          La lista de pacientes asignados y su historial de mediciones aún no está disponible: el backend todavía no
          expone esa información.
        </p>
      </div>
    </DashboardLayout>
  );
}
