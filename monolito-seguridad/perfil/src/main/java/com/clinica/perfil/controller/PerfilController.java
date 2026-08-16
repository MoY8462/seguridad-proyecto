package com.clinica.perfil.controller;

import com.clinica.core.security.AuthenticatedUser;
import com.clinica.core.security.UsuarioActual;
import com.clinica.perfil.dto.CompletarPerfilRequest;
import com.clinica.perfil.dto.DispositivoResponse;
import com.clinica.perfil.dto.PerfilResponse;
import com.clinica.perfil.dto.VincularDispositivoRequest;
import com.clinica.perfil.service.DispositivoService;
import com.clinica.perfil.service.PerfilService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * usuario_id y rol se obtienen SIEMPRE de {@code @UsuarioActual}, resuelto por :core
 * desde el JWT ya validado — nunca desde el body de la petición.
 */
@Tag(name = "Perfil")
@RestController
@RequestMapping("/api/perfil")
public class PerfilController {

    private final PerfilService perfilService;
    private final DispositivoService dispositivoService;

    public PerfilController(PerfilService perfilService, DispositivoService dispositivoService) {
        this.perfilService = perfilService;
        this.dispositivoService = dispositivoService;
    }

    @PostMapping("/completar")
    public ResponseEntity<PerfilResponse> completar(@UsuarioActual AuthenticatedUser usuarioActual,
                                                      @Valid @RequestBody CompletarPerfilRequest request) {
        PerfilResponse response = perfilService.completar(usuarioActual, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/me")
    public ResponseEntity<PerfilResponse> obtenerMiPerfil(@UsuarioActual AuthenticatedUser usuarioActual) {
        return ResponseEntity.ok(perfilService.obtenerMiPerfil(usuarioActual));
    }

    @PostMapping("/paciente/dispositivos")
    public ResponseEntity<DispositivoResponse> vincularDispositivo(@UsuarioActual AuthenticatedUser usuarioActual,
                                                                     @Valid @RequestBody VincularDispositivoRequest request) {
        DispositivoResponse response = dispositivoService.vincular(usuarioActual, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
