package com.sivareddy.ecommerceapi.controller;

import com.sivareddy.ecommerceapi.dto.AuthRequest;
import com.sivareddy.ecommerceapi.entity.User;
import com.sivareddy.ecommerceapi.repository.UserRepository;
import com.sivareddy.ecommerceapi.security.JwtService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtService jwtService;

    @PostMapping("/register")
    public User register(@RequestBody User user) {

        user.setRole("USER");

        return userRepository.save(user);
    }

    @PostMapping("/login")
    public String login(@RequestBody AuthRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getPassword().equals(request.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        return jwtService.generateToken(user.getEmail());
    }
}