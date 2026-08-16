import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/shared/components/ui/Button';
import { Kicker } from '@/shared/components/ui/Kicker';
import { useSesionViewModel } from '@/viewmodel/useSesionViewModel';
import { RUTAS } from '@/router/rutas';

interface Props {
  titulo: string;
  children: ReactNode;
}

export function DashboardLayout({ titulo, children }: Props) {
  const navigate = useNavigate();
  const { sesion, cerrarSesion, cerrandoSesion } = useSesionViewModel();

  async function manejarCerrarSesion() {
    await cerrarSesion();
    navigate(RUTAS.bienvenida);
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b-2 border-slate-200">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <div>
            <Kicker>Portal de salud</Kicker>
            <h1 className="font-heading mt-1 text-xl text-slate-900">{titulo}</h1>
          </div>
          <div className="flex items-center gap-4">
            {sesion && <span className="hidden text-sm text-slate-500 sm:inline">{sesion.usuario.email}</span>}
            <Button variante="secondary" onClick={manejarCerrarSesion} cargando={cerrandoSesion}>
              Cerrar sesión
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
    </div>
  );
}
