interface Props {
  mensaje: string | null;
}

/**
 * Muestra `detail` de un error RFC 7807 de forma consistente en toda la
 * app. Las Vistas nunca deben renderizar campos técnicos del error.
 */
export function ErrorBanner({ mensaje }: Props) {
  if (!mensaje) return null;

  return (
    <div role="alert" className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
      <svg viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M18 10A8 8 0 1 1 2 10a8 8 0 0 1 16 0Zm-7-4a1 1 0 1 0-2 0v4a1 1 0 1 0 2 0V6Zm-1 7a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Z"
          clipRule="evenodd"
        />
      </svg>
      <p>{mensaje}</p>
    </div>
  );
}
