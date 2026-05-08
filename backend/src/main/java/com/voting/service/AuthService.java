package com.voting.service;

import com.voting.audit.AuditableAction;
import com.voting.domain.RevokedToken;
import com.voting.domain.Role;
import com.voting.domain.User;
import com.voting.dto.AuthDtos;
import com.voting.exception.AppException;
import com.voting.repository.RevokedTokenRepository;
import com.voting.repository.UserRepository;
import com.voting.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final RevokedTokenRepository revokedTokenRepository;
    @Value("${app.admin-setup-key:}")
    private String adminSetupKey;

    public AuthDtos.AuthResponse register(AuthDtos.RegisterRequest request) {
        return registerWithRole(request.getEmail(), request.getPassword(), request.getFullName(), Role.VOTER);
    }

    @AuditableAction("ADMIN_BOOTSTRAPPED")
    public AuthDtos.AuthResponse createAdmin(AuthDtos.CreateAdminRequest request) {
        if (adminSetupKey.isBlank()) {
            throw new AppException("Admin setup key is not configured");
        }
        if (!adminSetupKey.equals(request.getSetupKey())) {
            throw new AppException("Invalid admin setup key");
        }
        if (userRepository.existsByRole(Role.ADMIN)) {
            throw new AppException("Admin already exists. Use existing admin account.");
        }
        return registerWithRole(request.getEmail(), request.getPassword(), request.getFullName(), Role.ADMIN);
    }

    private AuthDtos.AuthResponse registerWithRole(String email, String password, String fullName, Role role) {
        if (userRepository.findByEmail(email).isPresent()) {
            throw new AppException("Email already registered");
        }
        User user = User.builder()
                .email(email)
                .fullName(fullName)
                .passwordHash(passwordEncoder.encode(password))
                .role(role)
                .active(true)
                .build();
        userRepository.save(user);
        String token = jwtService.generateToken(user.getEmail(), user.getRole().name());
        return new AuthDtos.AuthResponse(token, user.getRole().name(), user.getEmail());
    }

    @AuditableAction("LOGIN")
    public AuthDtos.AuthResponse login(AuthDtos.LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new AppException("Invalid credentials"));
        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new AppException("Invalid credentials");
        }
        String token = jwtService.generateToken(user.getEmail(), user.getRole().name());
        return new AuthDtos.AuthResponse(token, user.getRole().name(), user.getEmail());
    }

    @AuditableAction("LOGOUT")
    public void logout(String token) {
        revokedTokenRepository.save(RevokedToken.builder().token(token).revokedAt(LocalDateTime.now()).build());
    }
}
