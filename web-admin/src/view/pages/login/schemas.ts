import { z } from 'zod';

export const esquemaLogin = z.object({
  email: z.string().min(1, 'Ingresa tu correo.').email('Ingresa un correo válido.'),
  password: z.string().min(1, 'Ingresa tu contraseña.'),
});

export type DatosLogin = z.infer<typeof esquemaLogin>;
