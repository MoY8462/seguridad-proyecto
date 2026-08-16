const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js';

let cargaPromise: Promise<Window['turnstile']> | null = null;

/**
 * Carga el script de Cloudflare Turnstile una sola vez sin importar cuántos
 * `CaptchaWidget` lo usen en la misma página; llamadas repetidas reutilizan
 * la misma promesa/instancia global (`window.turnstile`).
 */
export function cargarTurnstile(): Promise<NonNullable<Window['turnstile']>> {
  if (window.turnstile) {
    return Promise.resolve(window.turnstile);
  }

  if (!cargaPromise) {
    cargaPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = SCRIPT_URL;
      script.async = true;
      script.defer = true;
      script.onload = () => {
        if (window.turnstile) {
          resolve(window.turnstile);
        } else {
          reject(new Error('Cloudflare Turnstile no se inicializó correctamente'));
        }
      };
      script.onerror = () => reject(new Error('No se pudo cargar el script de Cloudflare Turnstile'));
      document.head.appendChild(script);
    });
  }

  return cargaPromise as Promise<NonNullable<Window['turnstile']>>;
}
