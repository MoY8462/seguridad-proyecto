import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { TextField } from '@/shared/components/ui/TextField';
import { SelectField } from '@/shared/components/ui/SelectField';
import { Button } from '@/shared/components/ui/Button';
import { Kicker } from '@/shared/components/ui/Kicker';
import type { CompletarPerfilInputSinNombre } from '@/domain/entities/Perfil';
import { esquemaPerfilPaciente, type DatosPerfilPaciente } from '../schemas';

interface Props {
  enviando: boolean;
  onEnviar: (input: CompletarPerfilInputSinNombre) => void;
}

export function FormularioPerfilPaciente({ enviando, onEnviar }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DatosPerfilPaciente>({ resolver: zodResolver(esquemaPerfilPaciente) });

  function alEnviar(datos: DatosPerfilPaciente) {
    onEnviar({
      rol: 'PACIENTE',
      ...datos,
      edad: Number(datos.edad),
      peso: datos.peso ? Number(datos.peso) : undefined,
      talla: datos.talla ? Number(datos.talla) : undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit(alEnviar)} className="flex flex-col gap-4" noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField label="Edad" type="number" error={errors.edad?.message} {...register('edad')} />
        <SelectField label="Género" error={errors.genero?.message} defaultValue="" {...register('genero')}>
          <option value="" disabled>
            Selecciona una opción
          </option>
          <option value="femenino">Femenino</option>
          <option value="masculino">Masculino</option>
          <option value="otro">Otro</option>
          <option value="prefiero_no_decir">Prefiero no decir</option>
        </SelectField>
      </div>
      <TextField label="Teléfono" type="tel" autoComplete="tel" error={errors.telefono?.message} {...register('telefono')} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField label="Peso en kg (opcional)" type="number" error={errors.peso?.message} {...register('peso')} />
        <TextField label="Talla en cm (opcional)" type="number" error={errors.talla?.message} {...register('talla')} />
      </div>

      <hr className="my-1 border-t-2 border-slate-200" />
      <Kicker>Información clínica (opcional)</Kicker>
      <TextField
        label="Tipo de diabetes"
        error={errors.tipoDiabetes?.message}
        {...register('tipoDiabetes')}
      />
      <TextField
        label="Comorbilidades"
        error={errors.comorbilidades?.message}
        {...register('comorbilidades')}
      />
      <TextField
        label="Glucosa promedio (mg/dL)"
        error={errors.glucosaPromedio?.message}
        {...register('glucosaPromedio')}
      />
      <TextField
        label="Número de seguro social"
        error={errors.numeroSeguroSocial?.message}
        {...register('numeroSeguroSocial')}
      />

      <hr className="my-1 border-t-2 border-slate-200" />
      <Kicker>Contacto de emergencia (opcional)</Kicker>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField
          label="Nombre"
          error={errors.contactoEmergenciaNombre?.message}
          {...register('contactoEmergenciaNombre')}
        />
        <TextField
          label="Teléfono"
          type="tel"
          error={errors.contactoEmergenciaTelefono?.message}
          {...register('contactoEmergenciaTelefono')}
        />
      </div>
      <Button type="submit" cargando={enviando} className="mt-2 w-full">
        Completar registro
      </Button>
    </form>
  );
}
