package com.kirana.store.controller;

import com.kirana.store.dto.ApiResponse;
import com.kirana.store.dto.LoginResponse;
import com.kirana.store.service.Impl.UserServiceImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {
    @Autowired
    private UserServiceImpl userService;

    @GetMapping("/all")
    private ApiResponse<List<LoginResponse>> getAllUsers() {
        List<LoginResponse> responses = userService.getAllUsers();
        return new ApiResponse<>(true, "Retrieve all users", responses);
    }
}