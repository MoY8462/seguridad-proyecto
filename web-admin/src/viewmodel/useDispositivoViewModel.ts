import { useCallback, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import type { DispositivoIot, VincularDispositivoInput } from '@/domain/entities/Dispositivo';
import { vincularDispositivo as vincularDispositivoUseCase } from '@/domain/usecases/vincularDispositivo';
import { perfilRepository } from '@/infrastructure/container';
import { mensajeDeError } from '@/shared/utils/mensajesError';

/**
 * ViewModel del dashboard de paciente para vincular un dispositivo IoT.
 */
export function useDispositivoViewModel() {
  const [errorMensaje, setErrorMensaje] = useState<string | null>(null);
  const [dispositivoVinculado, setDispositivoVinculado] = useState<DispositivoIot | null>(null);

  const mutation = useMutation({
    mutationFn: (input: VincularDispositivoInput) => vincularDispositivoUseCase(perfilRepository, input),
  });

  const vincular = useCallback(
    async (input: VincularDispositivoInput) => {
      setErrorMensaje(null);
      try {
        const dispositivo = await mutation.mutateAsync(input);
        setDispositivoVinculado(dispositivo);
      } catch (error) {
        setErrorMensaje(mensajeDeError(error, 'No se pudo vincular el dispositivo.'));
      }
    },
    [mutation],
  );

  return {
    vincular,
    vinculando: mutation.isPending,
    errorMensaje,
    dispositivoVinculado,
  };
}
