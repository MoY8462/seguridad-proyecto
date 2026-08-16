import { forwardRef, useId, type InputHTMLAttributes } from 'react';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  descripcion?: string;
}

export const TextField = forwardRef<HTMLInputElement, Props>(function TextField(
  { label, error, descripcion, id, className = '', ...props },
  ref,
) {
  const idGenerado = useId();
  const inputId = id ?? idGenerado;
  const descripcionId = descripcion ? `${inputId}-descripcion` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        ref={ref}
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={[descripcionId, errorId].filter(Boolean).join(' ') || undefined}
        className={`rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition-colors placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 ${
          error ? 'border-red-400' : 'border-slate-300'
        } ${className}`}
        {...props}
      />
      {descripcion && !error && (
        <p id={descripcionId} className="text-xs text-slate-500">
          {descripcion}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
});
