# Módulo centralizado de Registro y Login

Backend de autenticación centralizado para dos apps internas (pacientes y
personal clínico/administrativo). Monolito modular en un único contenedor,
con fronteras físicas entre módulos aplicadas por Gradle.

## Arquitectura

```
:core       → seguridad transversal (JWT RS256, OTP, CAPTCHA, rate limiting,
               manejo global de excepciones, cifrado de campo AES-256-GCM)
:identidad  → registro, login, OTP, sesiones/JWT       (depende de :core)
:perfil     → datos de rol y de salud                  (depende de :core,
               NUNCA de :identidad — el usuario_id/rol llega ya resuelto
               desde el JWT vía :core)
:app        → arranque, dos DataSource/EntityManagerFactory, Redis,
               Spring Security, OpenAPI, Actuator
```

Dos bases PostgreSQL físicamente separadas (`identidad`, `perfil`), cada una con
su propio `DataSource`/`EntityManagerFactory`/`TransactionManager` y su propia
carpeta de migraciones Flyway. La relación `usuario_id` entre ambas es **lógica**
(resuelta en la capa de aplicación a partir del JWT), nunca una FK física.

## Requisitos

- Docker y Docker Compose
- Para desarrollo local sin Docker: JDK 21 y Gradle 8.10+ (o usar la imagen
  `gradle:8.10.2-jdk21` como en el `Dockerfile`)

## Levantar el entorno completo

```bash
cp .env.example .env
# completar DB_*_PASSWORD, REDIS_PASSWORD, JWT_PUBLIC_KEY/JWT_PRIVATE_KEY, ENCRYPTION_KEK
docker compose up --build
```

Esto levanta `db-identidad`, `db-perfil`, `redis` y `app` (con `depends_on` +
`condition: service_healthy` sobre los tres servicios de datos). La API queda
disponible en `http://localhost:8080` y Swagger UI en
`http://localhost:8080/swagger-ui.html`.

## Migraciones

Las migraciones Flyway se ejecutan **automáticamente al iniciar `app`**, una vez
por cada base de datos (dos instancias de `Flyway` independientes, configuradas
en `IdentidadPersistenceConfig` y `PerfilPersistenceConfig`). Los scripts viven en:

```
db/identidad/migrations/
db/perfil/migrations/
```

y se leen desde el sistema de archivos del contenedor (`filesystem:db/...`,
copiados por el `Dockerfile` junto al jar). Para apuntar a otra ubicación,
sobrescribir `FLYWAY_IDENTIDAD_LOCATION` / `FLYWAY_PERFIL_LOCATION`.

## Generar el par de llaves RSA para JWT (desarrollo local)

```bash
openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out jwt-private.pem
openssl rsa -pubout -in jwt-private.pem -out jwt-public.pem
```

Pegar el contenido completo (incluyendo `-----BEGIN/END-----`) en `JWT_PRIVATE_KEY`
y `JWT_PUBLIC_KEY` del `.env`. La llave privada solo la usa `:identidad` para
firmar (`JwtPrivateKeyConfig`); el filtro de `:core` (`JwtVerifier`) valida
únicamente con la pública.

## Generar la KEK de cifrado de columna

```bash
openssl rand -base64 32
```

Debe decodificar a exactamente 32 bytes (AES-256). Se carga en `ENCRYPTION_KEK`,
solo desde variable de entorno — nunca en `application.yml` versionado.

## Endpoints principales

### `:identidad` — `/api/auth/**` (públicos: register, login, verify-otp, refresh)

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/auth/register` | Registro base + envío de OTP (RF-01, RF-02) |
| POST | `/api/auth/verify-otp` | Verifica OTP de `registro` (activa el correo) o de `login` (emite tokens) |
| POST | `/api/auth/login` | Valida credenciales, CAPTCHA adaptativo (RF-06), envía OTP (RF-04) |
| POST | `/api/auth/refresh` | Rota el refresh token (RF-09) |
| POST | `/api/auth/logout` | Revoca el `jti` vigente en la blacklist de Redis (RF-08) — requiere JWT |

### `:perfil` — `/api/perfil/**` (todos requieren JWT)

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/perfil/completar` | Completa el perfil según el rol del JWT (RF-03) |
| GET | `/api/perfil/me` | Perfil del usuario autenticado |
| POST | `/api/perfil/paciente/dispositivos` | Vincula un dispositivo IoT (RF-11, solo rol PACIENTE) |

Todo lo demás (incluido `/actuator/**` salvo `/actuator/health`) requiere un JWT
válido y no revocado — `SecurityFilterChain` en `:core` es *deny by default*.

## Documentación adicional

- [`redis-keys.md`](./redis-keys.md): convención de llaves de Redis (OTP, rate
  limiting, blacklist de JWT).
