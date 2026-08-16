import { z } from 'zod';

export const esquemaRegistroBase = z
  .object({
    nombre: z.string().min(1, 'Ingresa tu nombre.'),
    apellidos: z.string().min(1, 'Ingresa tus apellidos.'),
    email: z.string().min(1, 'Ingresa tu correo.').email('Ingresa un correo válido.'),
    password: z
      .string()
      .min(12, 'La contraseña debe tener al menos 12 caracteres.')
      .regex(/[a-z]/, 'Incluye al menos una minúscula.')
      .regex(/[A-Z]/, 'Incluye al menos una mayúscula.')
      .regex(/\d/, 'Incluye al menos un número.'),
    confirmarPassword: z.string().min(1, 'Confirma tu contraseña.'),
    rol: z.enum(['PACIENTE', 'MEDICO', 'ENFERMERA', 'ADMINISTRADOR'], {
      message: 'Selecciona un rol.',
    }),
  })
  .refine((datos) => datos.password === datos.confirmarPassword, {
    message: 'Las contraseñas no coinciden.',
    path: ['confirmarPassword'],
  });

export type DatosRegistroBase = z.infer<typeof esquemaRegistroBase>;

export const esquemaPerfilPaciente = z.object({
  telefono: z.string().min(7, 'Ingresa un teléfono válido.'),
  genero: z.enum(['femenino', 'masculino', 'otro', 'prefiero_no_decir'], {
    message: 'Selecciona una opción.',
  }),
  // Se validan como string (el input HTML siempre entrega string) y se
  // convierten a number en FormularioPerfilPaciente al construir el payload
  // — evita el choque de tipos entrada/salida de z.coerce con useForm<T>.
  edad: z.string().min(1, 'Ingresa tu edad.').regex(/^\d+$/, 'Ingresa una edad válida.'),
  peso: z.string().optional(),
  talla: z.string().optional(),
  tipoDiabetes: z.string().optional(),
  comorbilidades: z.string().optional(),
  glucosaPromedio: z.string().optional(),
  numeroSeguroSocial: z.string().optional(),
  contactoEmergenciaNombre: z.string().optional(),
  contactoEmergenciaTelefono: z.string().optional(),
});
export type DatosPerfilPaciente = z.infer<typeof esquemaPerfilPaciente>;

export const esquemaPerfilMedico = z.object({
  cedula: z.string().min(1, 'Ingresa tu cédula profesional.'),
  especialidad: z.string().min(1, 'Ingresa tu especialidad.'),
  telefono: z.string().min(7, 'Ingresa un teléfono válido.'),
});
export type DatosPerfilMedico = z.infer<typeof esquemaPerfilMedico>;

export const esquemaPerfilEnfermera = z.object({
  cedula: z.string().min(1, 'Ingresa tu cédula profesional.'),
  area: z.string().min(1, 'Ingresa tu área asignada.'),
  telefono: z.string().min(7, 'Ingresa un teléfono válido.'),
});
export type DatosPerfilEnfermera = z.infer<typeof esquemaPerfilEnfermera>;

export const esquemaPerfilAdministrador = z.object({
  nivelPermisos: z.string().min(1, 'Ingresa el nivel de permisos.'),
  departamento: z.string().min(1, 'Ingresa tu departamento.'),
  telefono: z.string().min(7, 'Ingresa un teléfono válido.'),
});
export type DatosPerfilAdministrador = z.infer<typeof esquemaPerfilAdministrador>;
