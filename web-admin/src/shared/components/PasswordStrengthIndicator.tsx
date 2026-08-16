interface Props {
  password: string;
}

const NIVELES = [
  { etiqueta: 'Muy débil', color: 'bg-red-500' },
  { etiqueta: 'Débil', color: 'bg-orange-500' },
  { etiqueta: 'Aceptable', color: 'bg-amber-500' },
  { etiqueta: 'Fuerte', color: 'bg-primary-500' },
  { etiqueta: 'Muy fuerte', color: 'bg-primary-700' },
] as const;

export function calcularFuerzaPassword(password: string): number {
  if (!password) return 0;
  let puntos = 0;
  if (password.length >= 8) puntos++;
  if (password.length >= 12) puntos++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) puntos++;
  if (/\d/.test(password)) puntos++;
  if (/[^A-Za-z0-9]/.test(password)) puntos++;
  return Math.min(puntos, 4);
}

export function PasswordStrengthIndicator({ password }: Props) {
  if (!password) return null;

  const nivel = calcularFuerzaPassword(password);
  const { etiqueta, color } = NIVELES[nivel];

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex gap-1">
        {Array.from({ length: 4 }).map((_, indice) => (
          <span key={indice} className={`h-1.5 flex-1 rounded-full ${indice < nivel ? color : 'bg-slate-200'}`} />
        ))}
      </div>
      <p className="text-xs text-slate-500">
        Seguridad de la contraseña: <span className="font-medium">{etiqueta}</span>
      </p>
    </div>
  );
}
