CREATE TABLE usuarios (
    id                UUID PRIMARY KEY,
    correo            VARCHAR(255) NOT NULL UNIQUE,
    password_hash     VARCHAR(100) NOT NULL,
    rol               VARCHAR(20) NOT NULL
                      CHECK (rol IN ('PACIENTE', 'MEDICO', 'ENFERMERA', 'ADMINISTRADOR')),
    email_verificado  BOOLEAN NOT NULL DEFAULT FALSE,
    fecha_creacion    TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE sesiones (
    id                  UUID PRIMARY KEY,
    usuario_id          UUID NOT NULL REFERENCES usuarios (id),
    refresh_token_hash  VARCHAR(255) NOT NULL,
    expiracion          TIMESTAMPTZ NOT NULL,
    revocado            BOOLEAN NOT NULL DEFAULT FALSE,
    creado_en           TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_sesiones_usuario_revocado ON sesiones (usuario_id, revocado);
