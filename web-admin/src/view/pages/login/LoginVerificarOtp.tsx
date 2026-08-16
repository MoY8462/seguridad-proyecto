import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '@/view/layouts/AuthLayout';
import { ErrorBanner } from '@/shared/components/ErrorBanner';
import { OtpInput } from '@/shared/components/OtpInput';
import { Button } from '@/shared/components/ui/Button';
import { Kicker } from '@/shared/components/ui/Kicker';
import { useLoginViewModel } from '@/viewmodel/useLoginViewModel';
import { RUTAS, rutaDashboardParaRol } from '@/router/rutas';

export function LoginVerificarOtp() {
  const navigate = useNavigate();
  const {
    paso,
    datosPendientes,
    errorMensaje,
    intentosRestantesOtp,
    verificandoOtp,
    cuentaBloqueada,
    rolAutenticado,
    verificarCodigoOtp,
    reiniciar,
  } = useLoginViewModel();

  useEffect(() => {
    if (cuentaBloqueada) {
      navigate(RUTAS.cuentaBloqueada);
      return;
    }
    if (rolAutenticado) {
      navigate(rutaDashboardParaRol(rolAutenticado), { replace: true });
      return;
    }
    if (!datosPendientes && paso === 'credenciales') {
      navigate(RUTAS.login, { replace: true });
    }
  }, [paso, datosPendientes, cuentaBloqueada, rolAutenticado, navigate]);

  if (!datosPendientes) return null;

  function usarOtraCuenta() {
    reiniciar();
    navigate(RUTAS.login);
  }

  return (
    <AuthLayout ancho="max-w-xl">
      <div className="flex flex-col gap-5">
        <Kicker>Paso de verificación</Kicker>
        <h2 className="font-heading text-2xl text-slate-900">Confirma que eres tú</h2>
        <p className="max-w-[46ch] text-[15px] text-slate-700">
          Como cada vez que inicias sesión, enviamos un código de 6 dígitos a{' '}
          <strong className="font-semibold">{datosPendientes.email}</strong>.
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

        <Button type="button" variante="secondary" className="w-fit" onClick={usarOtraCuenta}>
          Usar otra cuenta
        </Button>
      </div>
    </AuthLayout>
  );
}
