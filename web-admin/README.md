# Portal de salud — Frontend de Registro y Login

SPA en React 18 + TypeScript que consume el backend del módulo de Registro y Login, construida
con una arquitectura MVVM en cinco capas (Vista → ViewModel → Dominio ← Infraestructura).

## Arquitectura

```
src/
  domain/           TypeScript puro, sin React ni librerías de UI.
    entities/       Tipos: Usuario, Sesion, Perfil, ProblemDetails, etc.
    ports/          Interfaces que el dominio necesita (IAuthRepository, IPerfilRepository, ITokenStorage).
    usecases/       Un caso de uso por función de negocio (registrarCuentaBase, verificarOtp, iniciarSesion, …).
  infrastructure/   Implementaciones concretas de los ports.
    http/           httpClient (Axios + interceptores), decodificación de JWT, mapeo a `Sesion`.
    repositories/   AuthRepositoryImpl, PerfilRepositoryImpl.
    storage/        TokenStorage (access token en memoria).
    container.ts    Punto único de composición: instancia los repositorios que consumen los ViewModels.
  viewmodel/        Hooks de React por flujo (useRegistroViewModel, useLoginViewModel, useSesionViewModel, …).
  view/             Páginas y layouts. Solo renderizan estado y disparan eventos hacia el ViewModel.
  router/           ProtectedRoute, PublicOnlyRoute, mapa de rutas y árbol de navegación.
  shared/           Componentes de UI reutilizables (OtpInput, CaptchaWidget, ErrorBanner, Toast, …) y utilidades.
```

La dependencia entre capas va en una sola dirección: la Vista consume ViewModels, los ViewModels
invocan casos de uso del dominio inyectándoles los repositorios concretos, y el dominio no conoce
ni React ni Axios.

## Requisitos

- Node.js 20+
- El backend del módulo de Registro y Login corriendo y accesible.

## Levantar el proyecto en desarrollo

```bash
npm install
cp .env.example .env   # y ajusta VITE_API_BASE_URL a la URL de tu backend
npm run dev
```

La app queda disponible en `http://localhost:5173`. Todas las peticiones al backend usan como
base la variable `VITE_API_BASE_URL` (ver `.env.example`).

## Scripts

- `npm run dev` — servidor de desarrollo con recarga en caliente.
- `npm run build` — build de producción (incluye chequeo de tipos).
- `npm run preview` — sirve el build de producción localmente.
- `npm run lint` — linting con oxlint.

## Supuesto sobre el manejo de tokens (léelo antes de integrar con tu backend)

- **Access token**: vive únicamente en una variable de módulo en memoria
  (`src/infrastructure/storage/TokenStorage.ts`), nunca en `localStorage` ni `sessionStorage`.
  Dado que el token da acceso a datos de salud, persistirlo en almacenamiento accesible por
  cualquier script lo expondría a robo vía XSS. Como consecuencia, se pierde al recargar la
  página a propósito — por eso la app intenta un refresh silencioso al montar
  (`useBootstrapSesionViewModel`) antes de decidir si redirige a `/login`.
- **Refresh token**: se asume que el backend lo expone como cookie `httpOnly` (nunca leída ni
  escrita desde JavaScript) y que viaja automáticamente gracias a `withCredentials: true` en las
  peticiones a `/api/auth/refresh` (ver `src/infrastructure/http/httpClient.ts`). Si tu backend
  todavía no implementa el refresh token como cookie `httpOnly`, ese es exactamente el punto que
  debe migrarse antes de llevar esto a producción — está señalado con un comentario en
  `TokenStorage.ts` y en `httpClient.ts`.
- El interceptor de `httpClient` adjunta el Bearer token en cada request, captura un 401,
  intenta un refresh una sola vez y reintenta la petición original; si el refresh también falla,
  limpia la sesión en memoria y navega a `/sesion-expirada` (vía un bus de eventos desacoplado de
  React Router, para que infraestructura no dependa de la capa de Vista).

## CAPTCHA

`src/shared/components/CaptchaWidget.tsx` es un wrapper que oculta al proveedor real de CAPTCHA
detrás de una interfaz propia (`onVerificado(token)`). Actualmente simula la verificación —
está marcado con un `TODO` explícito para sustituirlo por el SDK real (reCAPTCHA, hCaptcha,
Turnstile, …) antes de producción, sin que ninguna Vista que lo consume necesite cambiar.

## Contrato de API

| Endpoint | Método | Uso |
|---|---|---|
| `/api/auth/register` | POST | Registro base (Paso 1) |
| `/api/auth/verify-otp` | POST | Verifica OTP (`proposito: "registro" \| "login"`) |
| `/api/auth/login` | POST | Login (la respuesta de error puede incluir `requiresCaptcha`) |
| `/api/auth/refresh` | POST | Renueva el access token |
| `/api/auth/logout` | POST | Revoca el token vigente |
| `/api/perfil/completar` | POST | Completa el perfil según el rol (Paso 2) |
| `/api/perfil/me` | GET | Perfil del usuario autenticado |
| `/api/perfil/paciente/dispositivos` | POST | Vincula un dispositivo IoT |

Todas las respuestas de error siguen el formato RFC 7807 (Problem Details); `httpClient` las
envuelve en `ApiError` (`src/domain/entities/ApiError.ts`) y las Vistas solo muestran el campo
`detail`.
