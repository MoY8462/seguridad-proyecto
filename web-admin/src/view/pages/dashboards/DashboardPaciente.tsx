import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { DashboardLayout } from '@/view/layouts/DashboardLayout';
import { Card } from '@/shared/components/ui/Card';
import { TextField } from '@/shared/components/ui/TextField';
import { Button } from '@/shared/components/ui/Button';
import { Kicker } from '@/shared/components/ui/Kicker';
import { Tag } from '@/shared/components/ui/Tag';
import { ErrorBanner } from '@/shared/components/ErrorBanner';
import { usePerfilViewModel } from '@/viewmodel/usePerfilViewModel';
import { useDispositivoViewModel } from '@/viewmodel/useDispositivoViewModel';
import type { PerfilPaciente } from '@/domain/entities/Perfil';

const esquemaDispositivo = z.object({
  identificadorDispositivo: z.string().min(1, 'Ingresa el identificador del dispositivo.'),
  nombre: z.string().min(1, 'Ponle un nombre al dispositivo.'),
  tipo: z.string().min(1, 'Indica el tipo de dispositivo.'),
});
type DatosDispositivo = z.infer<typeof esquemaDispositivo>;

export function DashboardPaciente() {
  const { perfil, cargando, errorMensaje } = usePerfilViewModel();
  const {
    vincular,
    vinculando,
    errorMensaje: errorDispositivo,
    dispositivoVinculado,
  } = useDispositivoViewModel();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DatosDispositivo>({ resolver: zodResolver(esquemaDispositivo) });

  async function alEnviar(datos: DatosDispositivo) {
    await vincular(datos);
    reset();
  }

  let perfilPaciente: PerfilPaciente | null = null;
  if (perfil && perfil.rol === 'PACIENTE') {
    perfilPaciente = perfil;
  }

  return (
    <DashboardLayout titulo="Panel del paciente">
      <div className="flex flex-col gap-8">
        {perfilPaciente && (
          <div>
            <h3 className="font-heading text-lg text-slate-900">Hola, {perfilPaciente.nombre}</h3>
            <p className="mt-1 text-sm text-slate-500">Aquí puedes revisar tu perfil y vincular dispositivos de monitoreo.</p>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <Kicker>Mi perfil</Kicker>
            {cargando && <p className="mt-3 text-sm text-slate-500">Cargando…</p>}
            <ErrorBanner mensaje={errorMensaje} />
            {perfilPaciente && (
              <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-slate-500">Nombre</dt>
                  <dd className="font-medium text-slate-900">{perfilPaciente.nombre}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Teléfono</dt>
                  <dd className="font-medium text-slate-900">{perfilPaciente.telefono}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Edad</dt>
                  <dd className="font-medium text-slate-900">{perfilPaciente.edad}</dd>
                </div>
                {perfilPaciente.tipoDiabetes && (
                  <div>
                    <dt className="text-slate-500">Tipo de diabetes</dt>
                    <dd className="font-medium text-slate-900">{perfilPaciente.tipoDiabetes}</dd>
                  </div>
                )}
              </dl>
            )}
          </Card>

          <Card>
            <Kicker>Dispositivos</Kicker>
            <p className="mt-1 text-sm text-slate-500">Conecta un dispositivo para monitorear tus signos vitales.</p>

            {dispositivoVinculado && (
              <div className="mt-4 flex items-center justify-between gap-3 rounded-md border border-slate-200 p-3.5">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{dispositivoVinculado.nombre}</p>
                  <p className="text-xs text-slate-500">{dispositivoVinculado.tipo}</p>
                </div>
                <Tag variante="accent">Vinculado</Tag>
              </div>
            )}

            <form onSubmit={handleSubmit(alEnviar)} className="mt-4 flex flex-col gap-4" noValidate>
              <ErrorBanner mensaje={errorDispositivo} />
              <TextField
                label="Identificador del dispositivo"
                error={errors.identificadorDispositivo?.message}
                {...register('identificadorDispositivo')}
              />
              <TextField label="Nombre" error={errors.nombre?.message} {...register('nombre')} />
              <TextField label="Tipo" error={errors.tipo?.message} {...register('tipo')} />
              <Button type="submit" cargando={vinculando} className="w-full">
                Vincular dispositivo
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
