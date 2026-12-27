package com.kirana.store.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RegisterResponse {
    private String id;

    private String username;

    private String role;

    private String status;

    private String mobile;
}
