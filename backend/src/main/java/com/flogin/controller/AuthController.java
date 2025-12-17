package com.flogin.controller;

import com.flogin.dto.LoginRequest;
import com.flogin.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import java.util.Base64;
import java.util.HashMap;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest loginRequest, BindingResult bindingResult) {
        // Kiểm tra lỗi validation từ DTO
        if (bindingResult.hasErrors()) {
            String errorMsg = bindingResult.getAllErrors().stream()
                    .map(error -> error.getDefaultMessage())
                    .collect(Collectors.joining(", "));
            return ResponseEntity.badRequest().body(errorMsg);
        }

        try {
            String result = authService.login(loginRequest);
            // Trả về JSON object với message và token giả (để frontend lưu localStorage)
            Map<String, String> response = new HashMap<>();
            response.put("message", result);
            // Tạo token đơn giản (không dùng JWT ở đây) - mã hóa username:timestamp
            String raw = loginRequest.getUsername() + ":" + System.currentTimeMillis();
            String token = Base64.getEncoder().encodeToString(raw.getBytes());
            response.put("token", token);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.status(401).body(e.getMessage());
        }
    }
}