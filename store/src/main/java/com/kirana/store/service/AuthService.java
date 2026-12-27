package com.kirana.store.service;

import com.kirana.store.dto.AuthResponse;
import com.kirana.store.dto.LoginRequest;
import com.kirana.store.dto.RegisterRequest;

public interface AuthService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(LoginRequest request);
}
