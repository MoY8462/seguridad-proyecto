-- usuario_id es una referencia LÓGICA al id de usuarios en la base `identidad`.
-- Nunca se declara FK física entre bases de datos distintas: la relación se
-- resuelve en la capa de aplicación a partir del JWT ya validado.

CREATE TABLE perfil_paciente (
    usuario_id                    UUID PRIMARY KEY,
    nombre                        VARCHAR(255) NOT NULL,
    edad                          INTEGER,
    peso                          NUMERIC(5, 2),
    talla                         NUMERIC(5, 2),
    genero                        VARCHAR(30),
    tipo_diabetes                 BYTEA,
    comorbilidades                BYTEA,
    glucosa_promedio              BYTEA,
    numero_seguro_social          BYTEA,
    medico_tratante_id            UUID,
    contacto_emergencia_nombre    VARCHAR(255),
    contacto_emergencia_telefono  VARCHAR(30),
    creado_en                     TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at                    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE perfil_medico (
    usuario_id      UUID PRIMARY KEY,
    nombre          VARCHAR(255) NOT NULL,
    cedula          VARCHAR(50) NOT NULL,
    especialidad    VARCHAR(150),
    institucion     VARCHAR(255),
    firma_digital   TEXT,
    creado_en       TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE perfil_enfermera (
    usuario_id    UUID PRIMARY KEY,
    nombre        VARCHAR(255) NOT NULL,
    cedula        VARCHAR(50) NOT NULL,
    area          VARCHAR(150),
    institucion   VARCHAR(255),
    creado_en     TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE perfil_administrador (
    usuario_id       UUID PRIMARY KEY,
    nombre           VARCHAR(255) NOT NULL,
    nivel_permisos   VARCHAR(50) NOT NULL,
    departamento     VARCHAR(150),
    creado_en        TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);
