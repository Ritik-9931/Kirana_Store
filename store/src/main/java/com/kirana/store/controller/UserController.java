package com.kirana.store.controller;

import com.kirana.store.dto.ApiResponse;
import com.kirana.store.dto.LoginResponse;
import com.kirana.store.service.Impl.UserServiceImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class UserController {
    @Autowired
    private UserServiceImpl userService;

    @GetMapping("/{id}")
    @PreAuthorize("@userSecurity.isCurrentUserOrAdmin(#id, authentication)")
    public ApiResponse<LoginResponse> getUserById(@PathVariable String id) {
        LoginResponse response = userService.getUserById(id);
        return new ApiResponse<>(true, "user retrieve successfully", response);
    }
}
