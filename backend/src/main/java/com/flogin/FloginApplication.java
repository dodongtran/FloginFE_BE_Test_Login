package com.flogin;

import com.flogin.entity.User;
import com.flogin.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@SpringBootApplication
public class FloginApplication {

    public static void main(String[] args) {
        SpringApplication.run(FloginApplication.class, args);
    }

    @Bean
    public CommandLineRunner seedData(UserRepository userRepository, BCryptPasswordEncoder passwordEncoder) {
        return args -> {
            // Check if user already exists
            if (!userRepository.findByUsername("testuser").isPresent()) {
                User user = new User();
                user.setUsername("testuser");
                user.setPassword(passwordEncoder.encode("Test123456"));  // Encode password with BCrypt
                userRepository.save(user);
                System.out.println("✓ Seeded test user: testuser / Test123456");
            }
        };
    }
}

