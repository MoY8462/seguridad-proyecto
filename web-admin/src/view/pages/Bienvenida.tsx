import { Link } from 'react-router-dom';
import { Button } from '@/shared/components/ui/Button';
import { Kicker } from '@/shared/components/ui/Kicker';
import { Tag } from '@/shared/components/ui/Tag';
import { RUTAS } from '@/router/rutas';

export function Bienvenida() {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      <div className="flex flex-col gap-6 border-b border-slate-200 px-8 py-14 sm:px-14 lg:border-r lg:border-b-0">
        <Kicker>Portal de salud</Kicker>
        <h1 className="font-heading max-w-[14ch] text-4xl text-slate-900 sm:text-5xl">
          Seguimiento de enfermedades no transmisibles
        </h1>
        <hr className="border-t-2 border-slate-200" />
        <p className="max-w-[46ch] text-base text-slate-700">
          Plataforma institucional donde pacientes con diabetes o hipertensión y su equipo clínico comparten
          mediciones, indicaciones y seguimiento en un mismo expediente.
        </p>
        <div className="mt-auto flex flex-wrap gap-2">
          <Tag variante="accent">Datos cifrados</Tag>
          <Tag variante="neutral">Acceso verificado en dos pasos</Tag>
        </div>
      </div>

      <div className="flex flex-col justify-center gap-4 px-8 py-14 sm:px-14">
        <h4 className="font-heading text-lg text-slate-900">Acceder al sistema</h4>
        <p className="max-w-[34ch] text-sm text-slate-500">
          Si ya tienes una cuenta institucional o de paciente, inicia sesión. Si es tu primera vez, crea una cuenta.
        </p>
        <Link to={RUTAS.login}>
          <Button className="w-full justify-start px-4 py-3.5 text-[15px]">Iniciar sesión</Button>
        </Link>
        <Link to={RUTAS.registro}>
          <Button variante="secondary" className="w-full justify-start px-4 py-3.5 text-[15px]">
            Crear cuenta
          </Button>
        </Link>
      </div>
    </div>
  );
}
