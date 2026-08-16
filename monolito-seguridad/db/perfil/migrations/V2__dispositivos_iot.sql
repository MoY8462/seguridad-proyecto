-- Soporta RF-11 (POST /api/perfil/paciente/dispositivos).
CREATE TABLE perfil_paciente_dispositivo (
    id                 UUID PRIMARY KEY,
    usuario_id         UUID NOT NULL REFERENCES perfil_paciente (usuario_id),
    tipo               VARCHAR(100) NOT NULL,
    identificador      VARCHAR(255) NOT NULL,
    activo             BOOLEAN NOT NULL DEFAULT TRUE,
    fecha_vinculacion  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_dispositivo_usuario ON perfil_paciente_dispositivo (usuario_id);
CREATE UNIQUE INDEX uq_dispositivo_identificador ON perfil_paciente_dispositivo (identificador);
