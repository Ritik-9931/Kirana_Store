package com.kirana.store.service;

import com.kirana.store.dto.LoginRequest;
import com.kirana.store.dto.LoginResponse;
import com.kirana.store.dto.RegisterRequest;
import com.kirana.store.dto.RegisterResponse;

import java.util.List;

public interface UserService {
    RegisterResponse createUser(RegisterRequest request);
    LoginResponse loginUser(LoginRequest request);
    LoginResponse getUserById(String id);

    List<LoginResponse> getAllUsers();
}
