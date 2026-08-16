package com.clinica.perfil.service;

import com.clinica.core.error.DatosInvalidosException;
import com.clinica.core.error.RecursoNoEncontradoException;
import com.clinica.core.error.RecursoYaExisteException;
import com.clinica.core.security.AuthenticatedUser;
import com.clinica.perfil.dto.DispositivoResponse;
import com.clinica.perfil.dto.VincularDispositivoRequest;
import com.clinica.perfil.entity.DispositivoIot;
import com.clinica.perfil.repository.DispositivoIotRepository;
import com.clinica.perfil.repository.PerfilPacienteRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** RF-11: vincula un dispositivo IoT al perfil del paciente autenticado. */
@Service
public class DispositivoService {

    private final DispositivoIotRepository dispositivoRepository;
    private final PerfilPacienteRepository pacienteRepository;

    public DispositivoService(DispositivoIotRepository dispositivoRepository,
                               PerfilPacienteRepository pacienteRepository) {
        this.dispositivoRepository = dispositivoRepository;
        this.pacienteRepository = pacienteRepository;
    }

    @Transactional("perfilTransactionManager")
    public DispositivoResponse vincular(AuthenticatedUser usuarioActual, VincularDispositivoRequest request) {
        if (!"PACIENTE".equals(usuarioActual.rol())) {
            throw new DatosInvalidosException("Solo un usuario con rol PACIENTE puede vincular dispositivos IoT");
        }
        if (!pacienteRepository.existsById(usuarioActual.usuarioId())) {
            throw new RecursoNoEncontradoException("Debe completar su perfil de paciente antes de vincular dispositivos");
        }
        if (dispositivoRepository.existsByIdentificador(request.identificador())) {
            throw new RecursoYaExisteException("Ya existe un dispositivo registrado con ese identificador");
        }

        DispositivoIot dispositivo = new DispositivoIot(usuarioActual.usuarioId(), request.tipo(), request.identificador());
        dispositivoRepository.save(dispositivo);

        return new DispositivoResponse(dispositivo.getId(), dispositivo.getTipo(), dispositivo.getIdentificador(),
                dispositivo.isActivo(), dispositivo.getFechaVinculacion());
    }
}
