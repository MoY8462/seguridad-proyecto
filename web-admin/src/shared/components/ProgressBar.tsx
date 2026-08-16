interface Props {
  pasoActual: number;
  total: number;
  etiqueta: string;
}

export function ProgressBar({ pasoActual, total, etiqueta }: Props) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs font-medium text-slate-500">
        Paso {pasoActual} de {total} · {etiqueta}
      </span>
      <div className="flex gap-1" aria-hidden="true">
        {Array.from({ length: total }).map((_, indice) => (
          <span key={indice} className={`h-1 flex-1 ${indice < pasoActual ? 'bg-primary-600' : 'bg-slate-200'}`} />
        ))}
      </div>
    </div>
  );
}
