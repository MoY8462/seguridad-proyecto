import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '@/view/layouts/AuthLayout';
import { TextField } from '@/shared/components/ui/TextField';
import { Button } from '@/shared/components/ui/Button';
import { ErrorBanner } from '@/shared/components/ErrorBanner';
import { CaptchaWidget } from '@/shared/components/CaptchaWidget';
import { useLoginViewModel } from '@/viewmodel/useLoginViewModel';
import { RUTAS } from '@/router/rutas';
import { esquemaLogin, type DatosLogin } from './schemas';

export function LoginCredenciales() {
  const navigate = useNavigate();
  const { paso, errorMensaje, requiereCaptcha, cuentaBloqueada, enviandoCredenciales, enviarCredenciales } =
    useLoginViewModel();
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DatosLogin>({ resolver: zodResolver(esquemaLogin) });

  useEffect(() => {
    if (cuentaBloqueada) {
      navigate(RUTAS.cuentaBloqueada);
      return;
    }
    if (paso === 'verificar-otp') {
      navigate(RUTAS.loginVerificarOtp);
    }
  }, [paso, cuentaBloqueada, navigate]);

  function alEnviar(datos: DatosLogin) {
    void enviarCredenciales({ ...datos, captchaToken: captchaToken ?? undefined });
  }

  return (
    <AuthLayout ancho="max-w-md">
      <div className="flex flex-col gap-5">
        <h2 className="font-heading text-2xl text-slate-900">Iniciar sesión</h2>
        <hr className="border-t-2 border-slate-200" />

        <form onSubmit={handleSubmit(alEnviar)} className="flex flex-col gap-4" noValidate>
          <ErrorBanner mensaje={errorMensaje} />
          <TextField
            label="Correo electrónico"
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            {...register('email')}
          />
          <TextField
            label="Contraseña"
            type="password"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register('password')}
          />

          {requiereCaptcha && (
            <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
              <p className="mb-3 text-xs text-slate-600">
                Detectamos varios intentos fallidos en esta cuenta. Confirma que eres una persona para continuar.
              </p>
              <CaptchaWidget onVerificado={setCaptchaToken} />
            </div>
          )}

          <Button
            type="submit"
            cargando={enviandoCredenciales}
            disabled={requiereCaptcha && !captchaToken}
            className="mt-2 w-full"
          >
            Entrar
          </Button>
        </form>

        <hr className="border-t-2 border-slate-200" />
        <p className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
          ¿Aún no tienes cuenta?
          <Link to={RUTAS.registro}>
            <Button type="button" variante="secondary">
              Crear cuenta
            </Button>
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
