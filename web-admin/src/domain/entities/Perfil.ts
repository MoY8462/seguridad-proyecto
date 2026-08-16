interface PerfilBase {
  usuarioId: string;
  // El backend de :perfil nunca depende de :identidad — no conoce apellidos ni
  // email (esos viven solo en la base de identidad). `nombre` sí vive aquí:
  // se captura una sola vez en el paso 1 del registro y viaja al completar
  // el perfil (ver useRegistroViewModel), nunca se vuelve a pedir en el form.
  nombre: string;
}

export type Genero = 'femenino' | 'masculino' | 'otro' | 'prefiero_no_decir';

export interface PerfilPaciente extends PerfilBase {
  rol: 'PACIENTE';
  telefono: string;
  edad: number;
  peso?: number;
  talla?: number;
  genero: Genero;
  tipoDiabetes?: string;
  comorbilidades?: string;
  glucosaPromedio?: string;
  numeroSeguroSocial?: string;
  contactoEmergenciaNombre?: string;
  contactoEmergenciaTelefono?: string;
}

export interface PerfilMedico extends PerfilBase {
  rol: 'MEDICO';
  telefono: string;
  cedula: string;
  especialidad: string;
}

export interface PerfilEnfermera extends PerfilBase {
  rol: 'ENFERMERA';
  telefono: string;
  cedula: string;
  area: string;
}

export interface PerfilAdministrador extends PerfilBase {
  rol: 'ADMINISTRADOR';
  telefono: string;
  nivelPermisos: string;
  departamento?: string;
}

export type Perfil = PerfilPaciente | PerfilMedico | PerfilEnfermera | PerfilAdministrador;

// Lo que cada formulario por rol produce (sin `nombre`: lo inyecta
// useRegistroViewModel a partir del paso 1 antes de llamar al backend).
export type CompletarPerfilInputSinNombre =
  | ({ rol: 'PACIENTE' } & Omit<PerfilPaciente, keyof PerfilBase | 'rol'>)
  | ({ rol: 'MEDICO' } & Omit<PerfilMedico, keyof PerfilBase | 'rol'>)
  | ({ rol: 'ENFERMERA' } & Omit<PerfilEnfermera, keyof PerfilBase | 'rol'>)
  | ({ rol: 'ADMINISTRADOR' } & Omit<PerfilAdministrador, keyof PerfilBase | 'rol'>);

// Lo que realmente viaja al backend (POST /api/perfil/completar).
export type CompletarPerfilInput = CompletarPerfilInputSinNombre & { nombre: string };
