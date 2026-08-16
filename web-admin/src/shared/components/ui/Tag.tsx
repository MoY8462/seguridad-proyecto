import type { ReactNode } from 'react';

type Variante = 'accent' | 'neutral' | 'outline';

interface Props {
  children: ReactNode;
  variante?: Variante;
}

const estilosPorVariante: Record<Variante, string> = {
  accent: 'bg-primary-100 text-primary-700',
  neutral: 'bg-slate-100 text-slate-700',
  outline: 'border border-slate-300 text-slate-600',
};

export function Tag({ children, variante = 'neutral' }: Props) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${estilosPorVariante[variante]}`}>
      {children}
    </span>
  );
}
