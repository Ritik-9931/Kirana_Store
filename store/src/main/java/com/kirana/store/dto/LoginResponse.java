package com.kirana.store.dto;

import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class LoginResponse {
    private String id;

    private String username;

    private String role;

    private String status;

    private String mobile;
}
