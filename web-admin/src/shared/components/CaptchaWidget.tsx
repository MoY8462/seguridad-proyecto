import { useEffect, useRef } from 'react';
import { cargarTurnstile } from '@/shared/utils/turnstileLoader';

interface Props {
  onVerificado: (token: string | null) => void;
}

const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;

/**
 * Oculta al proveedor real de CAPTCHA (Cloudflare Turnstile) detrás de esta
 * interfaz propia. Mientras siga emitiendo `onVerificado(token)` con el token
 * que el backend valida contra Cloudflare, ninguna Vista que lo consume
 * necesita cambiar si el proveedor cambia.
 */
export function CaptchaWidget({ onVerificado }: Props) {
  const contenedorRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    let montado = true;

    cargarTurnstile()
      .then((turnstile) => {
        if (!montado || !contenedorRef.current) return;
        widgetIdRef.current = turnstile.render(contenedorRef.current, {
          sitekey: SITE_KEY,
          callback: (token) => onVerificado(token),
          'expired-callback': () => onVerificado(null),
          'error-callback': () => onVerificado(null),
        });
      })
      .catch((error: unknown) => {
        console.error('No se pudo inicializar Cloudflare Turnstile', error);
      });

    return () => {
      montado = false;
      if (widgetIdRef.current) {
        window.turnstile?.remove(widgetIdRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex justify-center">
      <div ref={contenedorRef} />
    </div>
  );
}
