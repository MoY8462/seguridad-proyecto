import { AuthRepositoryImpl } from './repositories/AuthRepositoryImpl';
import { PerfilRepositoryImpl } from './repositories/PerfilRepositoryImpl';
import { tokenStorage } from './storage/TokenStorage';

/**
 * Único punto donde se instancian las implementaciones concretas de
 * infraestructura. Los ViewModels importan de aquí para inyectar
 * dependencias a los casos de uso del dominio — el dominio nunca
 * instancia sus propias dependencias.
 */
export const authRepository = new AuthRepositoryImpl();
export const perfilRepository = new PerfilRepositoryImpl();

export { tokenStorage };
