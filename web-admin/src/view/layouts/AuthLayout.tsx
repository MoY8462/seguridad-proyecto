import type { ReactNode } from 'react';
import { Kicker } from '@/shared/components/ui/Kicker';

export function AuthLayout({ children, ancho = 'max-w-lg' }: { children: ReactNode; ancho?: string }) {
  return (
    <div className="min-h-screen bg-white px-6 py-10 sm:px-10 sm:py-14">
      <div className={`mx-auto flex w-full flex-col gap-6 ${ancho}`}>
        <Kicker>Portal de salud</Kicker>
        {children}
      </div>
    </div>
  );
}
