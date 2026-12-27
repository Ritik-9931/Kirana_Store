package com.kirana.store.service.Impl;

import com.kirana.store.dto.LoginRequest;
import com.kirana.store.dto.LoginResponse;
import com.kirana.store.dto.RegisterRequest;
import com.kirana.store.dto.RegisterResponse;
import com.kirana.store.model.Role;
import com.kirana.store.model.Status;
import com.kirana.store.model.User;
import com.kirana.store.repository.UserRepository;
import com.kirana.store.security.SecurityConfig;
import com.kirana.store.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserServiceImpl implements UserService {
    @Autowired
    private SecurityConfig securityConfig;

    @Autowired
    private UserRepository userRepository;

    @Override
    public RegisterResponse createUser(RegisterRequest request) {
        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(request.getPassword());
        user.setMobile(request.getMobile());

        user.setRole(Role.USER);
        user.setStatus(Status.ACTIVE);

        return null;
    }

    @Override
    public LoginResponse loginUser(LoginRequest request) {
        return null;
    }

    @Override
    public LoginResponse getUserById(String id) {
        User user = userRepository.findById(id).orElseThrow(
                () -> new RuntimeException("User not found")
        );

        LoginResponse response = new LoginResponse();
        response.setId(user.getId());
        response.setUsername(user.getUsername());
        response.setMobile(user.getMobile());
        response.setStatus(user.getStatus().getName());
        response.setRole(user.getRole().getName());

        return response;
    }

    @Override
    public List<LoginResponse> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(user -> {
                    LoginResponse response = new LoginResponse();
                    response.setId(user.getId());
                    response.setUsername(user.getUsername());
                    response.setMobile(user.getMobile());
                    response.setStatus(user.getStatus().getName());
                    response.setRole(user.getRole().getName());
                    return response;
                })
                .toList();
    }
}