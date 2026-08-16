import type { CompletarPerfilInput, Perfil } from '../entities/Perfil';
import type { DispositivoIot, VincularDispositivoInput } from '../entities/Dispositivo';

export interface IPerfilRepository {
  completarPerfil(input: CompletarPerfilInput): Promise<Perfil>;
  obtenerPerfilActual(): Promise<Perfil>;
  vincularDispositivo(input: VincularDispositivoInput): Promise<DispositivoIot>;
}
