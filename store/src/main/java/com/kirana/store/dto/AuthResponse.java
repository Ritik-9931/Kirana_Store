package com.kirana.store.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class AuthResponse {

    private boolean success;
    private String message;
    private AuthData data;
}
