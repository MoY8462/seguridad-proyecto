# Convención de llaves de Redis

Redis se usa exclusivamente para **estado efímero de seguridad**. Nada de lo que hay
aquí se persiste en PostgreSQL.

## OTP (`OtpService`, `:core`)

```
otp:{proposito}:{usuario_id}
```

- `proposito`: `registro` | `login` (según `OtpProposito`, en minúsculas).
- `usuario_id`: UUID del usuario.
- Tipo: **Hash** con campos `hash` (SHA-256 del código, nunca el código en claro) e
  `intentos` (contador de validaciones fallidas).
- TTL: 5 minutos (`security.otp.ttl`), reiniciado en cada `generar()`.
- Se borra explícitamente al validarse con éxito (un solo uso) o al agotar
  `security.otp.max-intentos`.

Ejemplo: `otp:login:3fa85f64-5717-4562-b3fc-2c963f66afa6`

## Rate limiting de login (`RateLimiterService`, `:core`)

```
ratelimit:login:{usuario_id}
```

- Bucket de Bucket4j respaldado en Redis (vía `bucket4j-redis` + Lettuce).
- Capacidad = `security.rate-limit.umbral-captcha` (por defecto 5), con refill
  íntegro cada `security.rate-limit.ventana` (por defecto 15 minutos).
- Al agotarse el presupuesto (`getAvailableTokens() == 0`) se exige CAPTCHA
  obligatorio en el siguiente intento de login (RF-06).
- Se elimina explícitamente (`removeProxy`) tras un login exitoso.

Ejemplo: `ratelimit:login:3fa85f64-5717-4562-b3fc-2c963f66afa6`

## Blacklist de JWT (`TokenBlacklistService`, `:core`)

```
jwt:blacklist:{jti}
```

- Tipo: **String** (valor `"1"`, irrelevante — solo importa la existencia de la llave).
- TTL: igual al tiempo restante hasta la expiración (`exp`) del token en el momento
  del logout — nunca un TTL fijo. Así la entrada desaparece sola cuando el token
  habría expirado de todas formas.
- Consultada por `JwtAuthenticationFilter` en **cada** request autenticado.

Ejemplo: `jwt:blacklist:8f14e45f-ceea-467e-adde-2f1d1d5f9c0e`
