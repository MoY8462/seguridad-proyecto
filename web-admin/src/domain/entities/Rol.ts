export type Rol = 'PACIENTE' | 'MEDICO' | 'ENFERMERA' | 'ADMINISTRADOR';

export function esRolValido(valor: string): valor is Rol {
  return valor === 'PACIENTE' || valor === 'MEDICO' || valor === 'ENFERMERA' || valor === 'ADMINISTRADOR';
}
