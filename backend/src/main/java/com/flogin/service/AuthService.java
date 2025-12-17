package com.flogin.service;

import com.flogin.dto.LoginRequest;
import com.flogin.entity.User;
import com.flogin.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    public String login(LoginRequest request) {
        Optional<User> userOptional = userRepository.findByUsername(request.getUsername());

        if (userOptional.isPresent()) {
            User user = userOptional.get();
            // So sánh mật khẩu với BCrypt
            if (passwordEncoder.matches(request.getPassword(), user.getPassword())) {
                return "Đăng nhập thành công";
            }
        }
        throw new RuntimeException("Sai tên đăng nhập hoặc mật khẩu");
    }
}