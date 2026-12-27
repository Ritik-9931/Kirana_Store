package com.kirana.store.security;

import com.kirana.store.service.RevokedTokenService;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.JwtException;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import lombok.RequiredArgsConstructor;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter
        extends OncePerRequestFilter {

    private final JwtService jwtService;

    private final CustomUserDetailsService userDetailsService;

    private final RevokedTokenService revokedTokenService;

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        String authHeader =
                request.getHeader("Authorization");

        // If no token is supplied, let Spring Security
        // handle whether this endpoint requires authentication.
        if (authHeader == null ||
                !authHeader.startsWith("Bearer ")) {

            filterChain.doFilter(request, response);
            return;
        }

        String token = authHeader.substring(7);

        try {

            // 1. Check whether token was logged out
            if (revokedTokenService.isTokenRevoked(token)) {

                sendUnauthorizedResponse(
                        response,
                        "Token has been revoked. Please login again."
                );

                return;
            }

            // 2. Extract username
            String username =
                    jwtService.extractUsername(token);

            // 3. Authenticate user if not already authenticated
            if (username != null &&
                    SecurityContextHolder.getContext()
                            .getAuthentication() == null) {

                UserDetails userDetails =
                        userDetailsService.loadUserByUsername(
                                username
                        );

                // 4. Validate token
                if (jwtService.isTokenValid(
                        token, userDetails)) {

                    UsernamePasswordAuthenticationToken
                            authentication =
                            new UsernamePasswordAuthenticationToken(
                                    userDetails,
                                    null,
                                    userDetails.getAuthorities()
                            );

                    SecurityContextHolder.getContext()
                            .setAuthentication(authentication);
                }
            }

        } catch (ExpiredJwtException e) {

            sendUnauthorizedResponse(
                    response,
                    "JWT token has expired. Please login again."
            );

            return;

        } catch (JwtException | IllegalArgumentException e) {

            sendUnauthorizedResponse(
                    response,
                    "Invalid JWT token."
            );

            return;
        }

        // Continue only after successful token processing
        filterChain.doFilter(request, response);
    }

    private void sendUnauthorizedResponse(
            HttpServletResponse response,
            String message
    ) throws IOException {

        SecurityContextHolder.clearContext();

        response.setStatus(
                HttpServletResponse.SC_UNAUTHORIZED
        );

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        // Fixed messages above contain no user-provided text
        response.getWriter().write(
                "{\"success\":false,\"message\":\""
                        + message + "\"}"
        );
    }
}
