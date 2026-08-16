import type { IPerfilRepository } from '@/domain/ports/IPerfilRepository';
import type { CompletarPerfilInput, Perfil } from '@/domain/entities/Perfil';
import type { DispositivoIot, VincularDispositivoInput } from '@/domain/entities/Dispositivo';
import { httpClient } from '../http/httpClient';

export class PerfilRepositoryImpl implements IPerfilRepository {
  async completarPerfil(input: CompletarPerfilInput): Promise<Perfil> {
    const { data } = await httpClient.post<Perfil>('/api/perfil/completar', input);
    return data;
  }

  async obtenerPerfilActual(): Promise<Perfil> {
    const { data } = await httpClient.get<Perfil>('/api/perfil/me');
    return data;
  }

  async vincularDispositivo(input: VincularDispositivoInput): Promise<DispositivoIot> {
    const { data } = await httpClient.post<DispositivoIot>('/api/perfil/paciente/dispositivos', input);
    return data;
  }
}
