package com.kirana.store.dto;

import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class LoginRequest {
    String mobile;
    String password;
}
