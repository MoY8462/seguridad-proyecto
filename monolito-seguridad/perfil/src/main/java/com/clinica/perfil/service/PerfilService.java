package com.clinica.perfil.service;

import com.clinica.core.error.DatosInvalidosException;
import com.clinica.core.error.RecursoNoEncontradoException;
import com.clinica.core.error.RecursoYaExisteException;
import com.clinica.core.security.AuthenticatedUser;
import com.clinica.perfil.dto.CompletarPerfilRequest;
import com.clinica.perfil.dto.PerfilResponse;
import com.clinica.perfil.entity.PerfilAdministrador;
import com.clinica.perfil.entity.PerfilEnfermera;
import com.clinica.perfil.entity.PerfilMedico;
import com.clinica.perfil.entity.PerfilPaciente;
import com.clinica.perfil.repository.PerfilAdministradorRepository;
import com.clinica.perfil.repository.PerfilEnfermeraRepository;
import com.clinica.perfil.repository.PerfilMedicoRepository;
import com.clinica.perfil.repository.PerfilPacienteRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * El rol y usuario_id SIEMPRE llegan desde {@link AuthenticatedUser} (resuelto en :core
 * a partir del JWT ya validado) — este servicio nunca los recibe desde el body de la
 * petición ni consulta a :identidad para obtenerlos.
 */
@Service
public class PerfilService {

    private final PerfilPacienteRepository pacienteRepository;
    private final PerfilMedicoRepository medicoRepository;
    private final PerfilEnfermeraRepository enfermeraRepository;
    private final PerfilAdministradorRepository administradorRepository;

    public PerfilService(PerfilPacienteRepository pacienteRepository, PerfilMedicoRepository medicoRepository,
                          PerfilEnfermeraRepository enfermeraRepository,
                          PerfilAdministradorRepository administradorRepository) {
        this.pacienteRepository = pacienteRepository;
        this.medicoRepository = medicoRepository;
        this.enfermeraRepository = enfermeraRepository;
        this.administradorRepository = administradorRepository;
    }

    @Transactional("perfilTransactionManager")
    public PerfilResponse completar(AuthenticatedUser usuarioActual, CompletarPerfilRequest request) {
        return switch (usuarioActual.rol()) {
            case "PACIENTE" -> completarPaciente(usuarioActual, request);
            case "MEDICO" -> completarMedico(usuarioActual, request);
            case "ENFERMERA" -> completarEnfermera(usuarioActual, request);
            case "ADMINISTRADOR" -> completarAdministrador(usuarioActual, request);
            default -> throw new DatosInvalidosException("Rol no soportado: " + usuarioActual.rol());
        };
    }

    @Transactional(value = "perfilTransactionManager", readOnly = true)
    public PerfilResponse obtenerMiPerfil(AuthenticatedUser usuarioActual) {
        return switch (usuarioActual.rol()) {
            case "PACIENTE" -> pacienteRepository.findById(usuarioActual.usuarioId())
                    .map(this::aPerfilResponse)
                    .orElseThrow(() -> new RecursoNoEncontradoException("Aún no ha completado su perfil de paciente"));
            case "MEDICO" -> medicoRepository.findById(usuarioActual.usuarioId())
                    .map(this::aPerfilResponse)
                    .orElseThrow(() -> new RecursoNoEncontradoException("Aún no ha completado su perfil médico"));
            case "ENFERMERA" -> enfermeraRepository.findById(usuarioActual.usuarioId())
                    .map(this::aPerfilResponse)
                    .orElseThrow(() -> new RecursoNoEncontradoException("Aún no ha completado su perfil de enfermería"));
            case "ADMINISTRADOR" -> administradorRepository.findById(usuarioActual.usuarioId())
                    .map(this::aPerfilResponse)
                    .orElseThrow(() -> new RecursoNoEncontradoException("Aún no ha completado su perfil administrativo"));
            default -> throw new DatosInvalidosException("Rol no soportado: " + usuarioActual.rol());
        };
    }

    private PerfilResponse completarPaciente(AuthenticatedUser usuario, CompletarPerfilRequest r) {
        if (pacienteRepository.existsById(usuario.usuarioId())) {
            throw new RecursoYaExisteException("El perfil de paciente ya fue completado");
        }
        PerfilPaciente paciente = new PerfilPaciente(usuario.usuarioId(), r.nombre(), r.telefono());
        paciente.actualizar(r.edad(), r.peso(), r.talla(), r.genero(), r.tipoDiabetes(), r.comorbilidades(),
                r.glucosaPromedio(), r.numeroSeguroSocial(), r.medicoTratanteId(),
                r.contactoEmergenciaNombre(), r.contactoEmergenciaTelefono());
        return aPerfilResponse(pacienteRepository.save(paciente));
    }

    private PerfilResponse completarMedico(AuthenticatedUser usuario, CompletarPerfilRequest r) {
        if (medicoRepository.existsById(usuario.usuarioId())) {
            throw new RecursoYaExisteException("El perfil médico ya fue completado");
        }
        if (r.cedula() == null || r.cedula().isBlank()) {
            throw new DatosInvalidosException("La cédula profesional es obligatoria para el rol MEDICO");
        }
        PerfilMedico medico = new PerfilMedico(usuario.usuarioId(), r.nombre(), r.telefono(), r.cedula(),
                r.especialidad(), r.institucion(), r.firmaDigital());
        return aPerfilResponse(medicoRepository.save(medico));
    }

    private PerfilResponse completarEnfermera(AuthenticatedUser usuario, CompletarPerfilRequest r) {
        if (enfermeraRepository.existsById(usuario.usuarioId())) {
            throw new RecursoYaExisteException("El perfil de enfermería ya fue completado");
        }
        if (r.cedula() == null || r.cedula().isBlank()) {
            throw new DatosInvalidosException("La cédula profesional es obligatoria para el rol ENFERMERA");
        }
        PerfilEnfermera enfermera = new PerfilEnfermera(usuario.usuarioId(), r.nombre(), r.telefono(), r.cedula(),
                r.area(), r.institucion());
        return aPerfilResponse(enfermeraRepository.save(enfermera));
    }

    private PerfilResponse completarAdministrador(AuthenticatedUser usuario, CompletarPerfilRequest r) {
        if (administradorRepository.existsById(usuario.usuarioId())) {
            throw new RecursoYaExisteException("El perfil administrativo ya fue completado");
        }
        if (r.nivelPermisos() == null || r.nivelPermisos().isBlank()) {
            throw new DatosInvalidosException("El nivel de permisos es obligatorio para el rol ADMINISTRADOR");
        }
        PerfilAdministrador admin = new PerfilAdministrador(usuario.usuarioId(), r.nombre(), r.telefono(),
                r.nivelPermisos(), r.departamento());
        return aPerfilResponse(administradorRepository.save(admin));
    }

    private PerfilResponse aPerfilResponse(PerfilPaciente p) {
        return new PerfilResponse(p.getUsuarioId(), "PACIENTE", p.getNombre(), p.getTelefono(), p.getEdad(),
                p.getPeso(), p.getTalla(), p.getGenero(), p.getTipoDiabetes(), p.getComorbilidades(),
                p.getGlucosaPromedio(), p.getNumeroSeguroSocial(), p.getMedicoTratanteId(),
                p.getContactoEmergenciaNombre(), p.getContactoEmergenciaTelefono(), null, null, null, null, null,
                null, null);
    }

    private PerfilResponse aPerfilResponse(PerfilMedico m) {
        return new PerfilResponse(m.getUsuarioId(), "MEDICO", m.getNombre(), m.getTelefono(), null, null, null,
                null, null, null, null, null, null, null, null, m.getCedula(), m.getEspecialidad(),
                m.getInstitucion(), m.getFirmaDigital(), null, null, null);
    }

    private PerfilResponse aPerfilResponse(PerfilEnfermera e) {
        return new PerfilResponse(e.getUsuarioId(), "ENFERMERA", e.getNombre(), e.getTelefono(), null, null, null,
                null, null, null, null, null, null, null, null, e.getCedula(), null, e.getInstitucion(), null,
                e.getArea(), null, null);
    }

    private PerfilResponse aPerfilResponse(PerfilAdministrador a) {
        return new PerfilResponse(a.getUsuarioId(), "ADMINISTRADOR", a.getNombre(), a.getTelefono(), null, null,
                null, null, null, null, null, null, null, null, null, null, null, null, null, null,
                a.getNivelPermisos(), a.getDepartamento());
    }
}
