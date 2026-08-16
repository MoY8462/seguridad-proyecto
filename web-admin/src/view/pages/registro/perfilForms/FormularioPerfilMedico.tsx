import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { TextField } from '@/shared/components/ui/TextField';
import { Button } from '@/shared/components/ui/Button';
import type { CompletarPerfilInputSinNombre } from '@/domain/entities/Perfil';
import { esquemaPerfilMedico, type DatosPerfilMedico } from '../schemas';

interface Props {
  enviando: boolean;
  onEnviar: (input: CompletarPerfilInputSinNombre) => void;
}

export function FormularioPerfilMedico({ enviando, onEnviar }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DatosPerfilMedico>({ resolver: zodResolver(esquemaPerfilMedico) });

  function alEnviar(datos: DatosPerfilMedico) {
    onEnviar({ rol: 'MEDICO', ...datos });
  }

  return (
    <form onSubmit={handleSubmit(alEnviar)} className="flex flex-col gap-4" noValidate>
      <TextField label="Cédula profesional" error={errors.cedula?.message} {...register('cedula')} />
      <TextField label="Especialidad" error={errors.especialidad?.message} {...register('especialidad')} />
      <TextField label="Teléfono" type="tel" autoComplete="tel" error={errors.telefono?.message} {...register('telefono')} />
      <Button type="submit" cargando={enviando} className="mt-2 w-full">
        Completar registro
      </Button>
    </form>
  );
}
