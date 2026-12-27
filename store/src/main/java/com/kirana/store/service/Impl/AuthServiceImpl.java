package com.kirana.store.service.Impl;

import com.kirana.store.dto.AuthData;
import com.kirana.store.dto.AuthResponse;
import com.kirana.store.dto.LoginRequest;
import com.kirana.store.dto.RegisterRequest;
import com.kirana.store.model.Role;
import com.kirana.store.model.Status;
import com.kirana.store.model.User;
import com.kirana.store.repository.UserRepository;
import com.kirana.store.security.CustomUserDetailsService;
import com.kirana.store.security.JwtService;
import com.kirana.store.service.AuthService;
import lombok.RequiredArgsConstructor;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

import org.springframework.security.core.userdetails.UserDetails;

import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final CustomUserDetailsService userDetailsService;


    // REGISTER
    @Override
    public AuthResponse register(RegisterRequest request) {

        // Normalize email
        String mobile = request.getMobile()
                .trim()
                .toLowerCase();

        // Check existing email
        if (userRepository.existsByMobile(mobile)) {

            throw new IllegalArgumentException(
                    "Mobile number is already registered"
            );
        }

        // Create new user
        User user = new User();

        user.setUsername(request.getUsername().trim());
        user.setMobile(request.getMobile());
        user.setStatus(Status.ACTIVE);
        user.setRole(Role.USER);

        // Encrypt password
        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        // Save user in MongoDB
        User savedUser = userRepository.save(user);

        // Load UserDetails
        UserDetails userDetails =
                userDetailsService.loadUserByUsername(mobile);

        // Generate JWT
        String token = null;

        return new AuthResponse(
                true,
                "Registration successful",
                new AuthData(savedUser.getId(), token)
        );
    }


    // LOGIN
    @Override
    public AuthResponse login(LoginRequest request) {

        String mobile = request.getMobile()
                .trim()
                .toLowerCase();

        // Authenticate user credentials
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        mobile,
                        request.getPassword()
                )
        );

        // Load authenticated user
        UserDetails userDetails =
                userDetailsService.loadUserByUsername(mobile);

        User user = userRepository.findByMobile(mobile).orElseThrow(
                () -> new RuntimeException("User not found")
        );

        // Generate JWT
        String token = jwtService.generateToken(userDetails);

        return new AuthResponse(
                true,
                "Login successful",
                new AuthData(user.getId(), token)
        );
    }
}