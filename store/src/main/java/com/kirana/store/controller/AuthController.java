
package com.kirana.store.controller;

import com.kirana.store.dto.AuthResponse;
import com.kirana.store.dto.LoginRequest;
import com.kirana.store.dto.RegisterRequest;
import com.kirana.store.service.AuthService;
import com.kirana.store.service.RevokedTokenService;
import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    private final RevokedTokenService revokedTokenService;

    // REGISTER API
    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {

        AuthResponse response = authService.register(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }


    // LOGIN API
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {

        AuthResponse response = authService.login(request);

        return ResponseEntity
                .status(HttpStatus.OK)
                .body(response);
    }

    // Keep your existing register and login methods here.

    @PostMapping("/logout")
    public ResponseEntity<?> logout(
            @RequestHeader(
                    value = "Authorization",
                    required = false
            ) String authHeader
    ) {

        if (authHeader == null ||
                !authHeader.startsWith("Bearer ")) {

            return ResponseEntity.badRequest().body(
                    Map.of(
                            "success", false,
                            "message", "JWT token is missing"
                    )
            );
        }

        String token = authHeader.substring(7);

        revokedTokenService.revokeToken(token);

        return ResponseEntity.ok(
                Map.of(
                        "success", true,
                        "message", "Logout successful"
                )
        );
    }

}
