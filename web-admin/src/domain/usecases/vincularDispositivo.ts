import type { IPerfilRepository } from '../ports/IPerfilRepository';
import type { DispositivoIot, VincularDispositivoInput } from '../entities/Dispositivo';

export function vincularDispositivo(
  perfilRepository: IPerfilRepository,
  input: VincularDispositivoInput,
): Promise<DispositivoIot> {
  return perfilRepository.vincularDispositivo(input);
}
