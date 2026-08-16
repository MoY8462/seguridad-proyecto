import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '@/view/layouts/AuthLayout';
import { ErrorBanner } from '@/shared/components/ErrorBanner';
import { ProgressBar } from '@/shared/components/ProgressBar';
import { useRegistroViewModel } from '@/viewmodel/useRegistroViewModel';
import { RUTAS } from '@/router/rutas';
import type { Rol } from '@/domain/entities/Rol';
import { FormularioPerfilPaciente } from './perfilForms/FormularioPerfilPaciente';
import { FormularioPerfilMedico } from './perfilForms/FormularioPerfilMedico';
import { FormularioPerfilEnfermera } from './perfilForms/FormularioPerfilEnfermera';
import { FormularioPerfilAdministrador } from './perfilForms/FormularioPerfilAdministrador';

const TITULOS_POR_ROL: Record<Rol, string> = {
  PACIENTE: 'Cuéntanos un poco más sobre ti',
  MEDICO: 'Completa tu perfil profesional',
  ENFERMERA: 'Completa tu perfil profesional',
  ADMINISTRADOR: 'Completa tu perfil administrativo',
};

export function RegistroCompletarPerfil() {
  const navigate = useNavigate();
  const { paso, datosPendientes, errorMensaje, enviandoPerfil, completarPerfil } = useRegistroViewModel();

  useEffect(() => {
    if (!datosPendientes) {
      navigate(RUTAS.registro, { replace: true });
      return;
    }
    if (paso === 'exito') {
      navigate(RUTAS.registroExito);
    }
  }, [paso, datosPendientes, navigate]);

  if (!datosPendientes) return null;

  return (
    <AuthLayout ancho="max-w-xl">
      <div className="flex flex-col gap-5">
        <div>
          <h2 className="font-heading text-2xl text-slate-900">{TITULOS_POR_ROL[datosPendientes.rol]}</h2>
          <div className="mt-3">
            <ProgressBar pasoActual={2} total={2} etiqueta={datosPendientes.rol} />
          </div>
        </div>
        <hr className="border-t-2 border-slate-200" />

        <ErrorBanner mensaje={errorMensaje} />

        {datosPendientes.rol === 'PACIENTE' && (
          <FormularioPerfilPaciente enviando={enviandoPerfil} onEnviar={completarPerfil} />
        )}
        {datosPendientes.rol === 'MEDICO' && (
          <FormularioPerfilMedico enviando={enviandoPerfil} onEnviar={completarPerfil} />
        )}
        {datosPendientes.rol === 'ENFERMERA' && (
          <FormularioPerfilEnfermera enviando={enviandoPerfil} onEnviar={completarPerfil} />
        )}
        {datosPendientes.rol === 'ADMINISTRADOR' && (
          <FormularioPerfilAdministrador enviando={enviandoPerfil} onEnviar={completarPerfil} />
        )}
      </div>
    </AuthLayout>
  );
}
