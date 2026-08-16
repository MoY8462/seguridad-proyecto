import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '@/view/layouts/AuthLayout';
import { ErrorBanner } from '@/shared/components/ErrorBanner';
import { OtpInput } from '@/shared/components/OtpInput';
import { Kicker } from '@/shared/components/ui/Kicker';
import { useRegistroViewModel } from '@/viewmodel/useRegistroViewModel';
import { RUTAS } from '@/router/rutas';

export function RegistroVerificarOtp() {
  const navigate = useNavigate();
  const { paso, datosPendientes, errorMensaje, intentosRestantesOtp, verificandoOtp, verificarCodigoOtp } =
    useRegistroViewModel();

  useEffect(() => {
    if (!datosPendientes && paso === 'datos-base') {
      navigate(RUTAS.registro, { replace: true });
      return;
    }
    if (paso === 'completar-perfil') {
      navigate(RUTAS.registroCompletarPerfil);
    }
  }, [paso, datosPendientes, navigate]);

  if (!datosPendientes) return null;

  return (
    <AuthLayout ancho="max-w-xl">
      <div className="flex flex-col gap-5">
        <Kicker>Paso de verificación</Kicker>
        <h2 className="font-heading text-2xl text-slate-900">Confirma tu correo</h2>
        <p className="max-w-[44ch] text-[15px] text-slate-700">
          Enviamos un código de 6 dígitos a <strong className="font-semibold">{datosPendientes.email}</strong>. Escríbelo
          aquí para terminar de crear tu cuenta.
        </p>
        <hr className="border-t-2 border-slate-200" />

        <ErrorBanner mensaje={errorMensaje} />

        <OtpInput
          expiraEn={datosPendientes.otpExpiraEn}
          deshabilitado={verificandoOtp}
          onCambio={(codigo) => {
            if (codigo.length === 6) {
              void verificarCodigoOtp(codigo);
            }
          }}
        />
        <p className="text-xs text-slate-500">Intentos restantes: {intentosRestantesOtp}</p>
      </div>
    </AuthLayout>
  );
}
