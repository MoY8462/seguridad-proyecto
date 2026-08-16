import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { TextField } from '@/shared/components/ui/TextField';
import { Button } from '@/shared/components/ui/Button';
import type { CompletarPerfilInputSinNombre } from '@/domain/entities/Perfil';
import { esquemaPerfilAdministrador, type DatosPerfilAdministrador } from '../schemas';

interface Props {
  enviando: boolean;
  onEnviar: (input: CompletarPerfilInputSinNombre) => void;
}

export function FormularioPerfilAdministrador({ enviando, onEnviar }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DatosPerfilAdministrador>({ resolver: zodResolver(esquemaPerfilAdministrador) });

  function alEnviar(datos: DatosPerfilAdministrador) {
    onEnviar({ rol: 'ADMINISTRADOR', ...datos });
  }

  return (
    <form onSubmit={handleSubmit(alEnviar)} className="flex flex-col gap-4" noValidate>
      <TextField label="Nivel de permisos" error={errors.nivelPermisos?.message} {...register('nivelPermisos')} />
      <TextField label="Departamento" error={errors.departamento?.message} {...register('departamento')} />
      <TextField label="Teléfono" type="tel" autoComplete="tel" error={errors.telefono?.message} {...register('telefono')} />
      <Button type="submit" cargando={enviando} className="mt-2 w-full">
        Completar registro
      </Button>
    </form>
  );
}
