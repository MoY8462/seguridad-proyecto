import { useEffect, useRef, useState, type ClipboardEvent, type KeyboardEvent } from 'react';
import { Button } from './ui/Button';

interface Props {
  longitud?: number;
  expiraEn: number;
  deshabilitado?: boolean;
  onCambio: (codigo: string) => void;
  onReenviar?: () => Promise<void>;
  cooldownReenvioSegundos?: number;
}

export function OtpInput({
  longitud = 6,
  expiraEn,
  deshabilitado = false,
  onCambio,
  onReenviar,
  cooldownReenvioSegundos = 30,
}: Props) {
  const [digitos, setDigitos] = useState<string[]>(() => Array(longitud).fill(''));
  const [segundosRestantes, setSegundosRestantes] = useState(() => calcularSegundosRestantes(expiraEn));
  const [cooldownReenvio, setCooldownReenvio] = useState(0);
  const [reenviando, setReenviando] = useState(false);
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    setDigitos(Array(longitud).fill(''));
  }, [expiraEn, longitud]);

  useEffect(() => {
    setSegundosRestantes(calcularSegundosRestantes(expiraEn));
    const intervalo = setInterval(() => {
      setSegundosRestantes(calcularSegundosRestantes(expiraEn));
    }, 1000);
    return () => clearInterval(intervalo);
  }, [expiraEn]);

  useEffect(() => {
    if (cooldownReenvio <= 0) return;
    const intervalo = setInterval(() => setCooldownReenvio((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(intervalo);
  }, [cooldownReenvio]);

  function actualizarDigito(indice: number, valor: string) {
    const limpio = valor.replace(/\D/g, '').slice(-1);
    const nuevos = [...digitos];
    nuevos[indice] = limpio;
    setDigitos(nuevos);
    onCambio(nuevos.join(''));
    if (limpio && indice < longitud - 1) {
      refs.current[indice + 1]?.focus();
    }
  }

  function manejarTeclado(indice: number, evento: KeyboardEvent<HTMLInputElement>) {
    if (evento.key === 'Backspace' && !digitos[indice] && indice > 0) {
      refs.current[indice - 1]?.focus();
    }
  }

  function manejarPegado(evento: ClipboardEvent<HTMLInputElement>) {
    const texto = evento.clipboardData.getData('text').replace(/\D/g, '').slice(0, longitud);
    if (!texto) return;
    evento.preventDefault();
    const nuevos = Array(longitud).fill('');
    for (let i = 0; i < texto.length; i++) nuevos[i] = texto[i];
    setDigitos(nuevos);
    onCambio(nuevos.join(''));
    refs.current[Math.min(texto.length, longitud - 1)]?.focus();
  }

  async function manejarReenvio() {
    if (!onReenviar || cooldownReenvio > 0 || reenviando) return;
    setReenviando(true);
    try {
      await onReenviar();
      setCooldownReenvio(cooldownReenvioSegundos);
    } finally {
      setReenviando(false);
    }
  }

  const expirado = segundosRestantes <= 0;

  return (
    <div className="flex flex-col items-start gap-4">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Código de verificación">
        {digitos.map((digito, indice) => (
          <input
            key={indice}
            ref={(el) => {
              refs.current[indice] = el;
            }}
            inputMode="numeric"
            autoComplete={indice === 0 ? 'one-time-code' : 'off'}
            maxLength={1}
            value={digito}
            disabled={deshabilitado || expirado}
            onChange={(e) => actualizarDigito(indice, e.target.value)}
            onKeyDown={(e) => manejarTeclado(indice, e)}
            onPaste={manejarPegado}
            className="font-heading h-[60px] w-[52px] rounded-lg border border-slate-300 bg-slate-50 text-center text-2xl text-slate-900 shadow-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 disabled:bg-slate-100"
          />
        ))}
      </div>

      <p className={`text-sm ${expirado ? 'font-medium text-red-600' : 'text-slate-500'}`}>
        {expirado ? 'El código expiró.' : `Expira en ${formatearTiempo(segundosRestantes)}`}
      </p>

      <div className="flex flex-col items-start gap-1">
        <Button
          type="button"
          variante="ghost"
          className="px-0"
          onClick={manejarReenvio}
          disabled={!onReenviar || cooldownReenvio > 0}
          cargando={reenviando}
        >
          {cooldownReenvio > 0 ? `Reenviar código (${cooldownReenvio}s)` : 'Reenviar código'}
        </Button>
        {!onReenviar && <p className="text-xs text-slate-400">El reenvío de código no está disponible todavía.</p>}
      </div>
    </div>
  );
}

function calcularSegundosRestantes(expiraEn: number): number {
  return Math.max(0, Math.round((expiraEn - Date.now()) / 1000));
}

function formatearTiempo(segundos: number): string {
  const minutos = Math.floor(segundos / 60);
  const resto = segundos % 60;
  return `${minutos}:${resto.toString().padStart(2, '0')}`;
}
