-- Teléfono de contacto directo, común a los 4 roles de perfil.
ALTER TABLE perfil_paciente ADD COLUMN telefono VARCHAR(30);
ALTER TABLE perfil_medico ADD COLUMN telefono VARCHAR(30);
ALTER TABLE perfil_enfermera ADD COLUMN telefono VARCHAR(30);
ALTER TABLE perfil_administrador ADD COLUMN telefono VARCHAR(30);
