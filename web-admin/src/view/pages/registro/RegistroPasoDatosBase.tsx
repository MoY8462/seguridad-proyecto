import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '@/view/layouts/AuthLayout';
import { TextField } from '@/shared/components/ui/TextField';
import { SelectField } from '@/shared/components/ui/SelectField';
import { Button } from '@/shared/components/ui/Button';
import { ErrorBanner } from '@/shared/components/ErrorBanner';
import { CaptchaWidget } from '@/shared/components/CaptchaWidget';
import { PasswordStrengthIndicator } from '@/shared/components/PasswordStrengthIndicator';
import { ProgressBar } from '@/shared/components/ProgressBar';
import { useRegistroViewModel } from '@/viewmodel/useRegistroViewModel';
import { RUTAS } from '@/router/rutas';
import { esquemaRegistroBase, type DatosRegistroBase } from './schemas';

export function RegistroPasoDatosBase() {
  const navigate = useNavigate();
  const { paso, errorMensaje, enviandoDatosBase, enviarDatosBase } = useRegistroViewModel();
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<DatosRegistroBase>({ resolver: zodResolver(esquemaRegistroBase) });

  useEffect(() => {
    if (paso === 'verificar-otp') {
      navigate(RUTAS.registroVerificarOtp);
    }
  }, [paso, navigate]);

  function alEnviar(datos: DatosRegistroBase) {
    if (!captchaToken) return;
    void enviarDatosBase({
      nombre: datos.nombre,
      apellidos: datos.apellidos,
      email: datos.email,
      password: datos.password,
      rol: datos.rol,
      captchaToken,
    });
  }

  return (
    <AuthLayout>
      <div className="flex flex-col gap-5">
        <div>
          <h2 className="font-heading text-2xl text-slate-900">Crear cuenta</h2>
          <div className="mt-3">
            <ProgressBar pasoActual={1} total={2} etiqueta="Datos base" />
          </div>
        </div>
        <hr className="border-t-2 border-slate-200" />

        <form onSubmit={handleSubmit(alEnviar)} className="flex flex-col gap-4" noValidate>
          <ErrorBanner mensaje={errorMensaje} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField label="Nombre" autoComplete="given-name" error={errors.nombre?.message} {...register('nombre')} />
            <TextField
              label="Apellidos"
              autoComplete="family-name"
              error={errors.apellidos?.message}
              {...register('apellidos')}
            />
          </div>
          <TextField
            label="Correo electrónico"
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            {...register('email')}
          />
          <SelectField label="Tipo de cuenta" error={errors.rol?.message} defaultValue="" {...register('rol')}>
            <option value="" disabled>
              Selecciona un rol
            </option>
            <option value="PACIENTE">Paciente</option>
            <option value="MEDICO">Médico</option>
            <option value="ENFERMERA">Enfermera</option>
            <option value="ADMINISTRADOR">Administrador</option>
          </SelectField>
          <div>
            <TextField
              label="Contraseña"
              type="password"
              autoComplete="new-password"
              error={errors.password?.message}
              {...register('password')}
            />
            <div className="mt-2">
              <PasswordStrengthIndicator password={watch('password') ?? ''} />
            </div>
          </div>
          <TextField
            label="Confirmar contraseña"
            type="password"
            autoComplete="new-password"
            error={errors.confirmarPassword?.message}
            {...register('confirmarPassword')}
          />

          <hr className="my-1 border-t-2 border-slate-200" />
          <CaptchaWidget onVerificado={setCaptchaToken} />

          <Button type="submit" cargando={enviandoDatosBase} disabled={!captchaToken} className="mt-2 w-full">
            Continuar
          </Button>
        </form>

        <p className="text-center text-sm text-slate-500">
          ¿Ya tienes cuenta?{' '}
          <Link to={RUTAS.login} className="font-medium text-primary-700 hover:underline">
            Inicia sesión
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
