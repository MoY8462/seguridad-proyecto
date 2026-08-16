package com.clinica.core.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

/**
 * Filtro único de validación de JWT: verifica firma/expiración con {@link JwtVerifier}
 * y consulta la blacklist de Redis en cada request para descartar tokens revocados (logout).
 * No autentica nada por sí mismo si el header falta o es inválido — deja que las reglas
 * "deny by default" del SecurityFilterChain respondan 401/403 según corresponda.
 */
@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private static final String BEARER_PREFIX = "Bearer ";

    private final JwtVerifier jwtVerifier;
    private final TokenBlacklistService blacklistService;

    public JwtAuthenticationFilter(JwtVerifier jwtVerifier, TokenBlacklistService blacklistService) {
        this.jwtVerifier = jwtVerifier;
        this.blacklistService = blacklistService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {

        extraerToken(request).flatMap(jwtVerifier::verificar).ifPresent(claims -> {
            if (blacklistService.estaRevocado(claims.jti())) {
                return;
            }
            AuthenticatedUser principal = new AuthenticatedUser(claims.usuarioId(), claims.rol(), claims.jti(), claims.expiraEn());
            List<GrantedAuthority> authorities = List.of(new SimpleGrantedAuthority("ROLE_" + claims.rol()));
            var authentication = new UsernamePasswordAuthenticationToken(principal, null, authorities);
            SecurityContextHolder.getContext().setAuthentication(authentication);
        });

        chain.doFilter(request, response);
    }

    private Optional<String> extraerToken(HttpServletRequest request) {
        String header = request.getHeader("Authorization");
        if (header != null && header.startsWith(BEARER_PREFIX)) {
            return Optional.of(header.substring(BEARER_PREFIX.length()));
        }
        return Optional.empty();
    }
}
