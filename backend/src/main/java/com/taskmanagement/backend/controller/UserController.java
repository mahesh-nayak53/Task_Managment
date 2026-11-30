package com.taskmanagement.backend.controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.taskmanagement.backend.dto.LoginRequest;
import com.taskmanagement.backend.dto.RegisterRequest;
import com.taskmanagement.backend.dto.UserResponse;
import com.taskmanagement.backend.service.UserService;

import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;

@RestController
@RequestMapping("/api/auth")

public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public UserResponse register(
            @Valid @RequestBody RegisterRequest request) {

        return userService.register(request);
    }
    

@PostMapping("/login")
public UserResponse login(
        @Valid @RequestBody LoginRequest request,
        HttpSession session) {

    UserResponse response = userService.login(request);

    // Store logged-in user's ID in the server-side session
    session.setAttribute("userId", response.getId());

    return response;
}


@PostMapping("/logout")
public String logout(HttpSession session) {

    session.invalidate();

    return "Logged out successfully";
}

@GetMapping("/me")
public UserResponse getCurrentUser(HttpSession session) {

    Long userId = (Long) session.getAttribute("userId");

    if (userId == null) {
        throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Please login first"
        );
    }

    return userService.getCurrentUser(userId);
}

}