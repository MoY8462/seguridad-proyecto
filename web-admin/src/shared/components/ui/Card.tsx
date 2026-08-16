import type { ReactNode } from 'react';

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/60 ${className}`}>
      {children}
    </div>
  );
}
