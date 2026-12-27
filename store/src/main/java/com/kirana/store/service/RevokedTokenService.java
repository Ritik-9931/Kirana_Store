package com.kirana.store.service;

import com.kirana.store.model.RevokedToken;
import com.kirana.store.repository.RevokedTokenRepository;

import com.kirana.store.security.JwtService;
import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Date;

@Service
@RequiredArgsConstructor
public class RevokedTokenService {

    private final RevokedTokenRepository repository;

    private final JwtService jwtService;

    // Check whether token is revoked
    public boolean isTokenRevoked(String token) {

        String tokenHash = jwtService.hashToken(token);

        return repository.existsByTokenHash(tokenHash);
    }

    // Revoke token during logout
    public void revokeToken(String token) {

        String tokenHash = jwtService.hashToken(token);

        // Avoid duplicate records
        if (repository.existsByTokenHash(tokenHash)) {
            return;
        }

        Date expiration = jwtService.extractExpiration(token);

        // No need to store an already expired token
        if (!expiration.after(new Date())) {
            return;
        }

        RevokedToken revokedToken = new RevokedToken();

        revokedToken.setTokenHash(tokenHash);
        revokedToken.setExpiresAt(expiration.toInstant());

        repository.save(revokedToken);
    }
}
