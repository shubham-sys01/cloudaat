package com.voting.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

public class AuthDtos {
    @Data
    public static class RegisterRequest {
        @Email
        private String email;
        @NotBlank
        private String password;
        @NotBlank
        private String fullName;
    }

    @Data
    public static class CreateAdminRequest {
        @NotBlank
        private String setupKey;
        @Email
        private String email;
        @NotBlank
        private String password;
        @NotBlank
        private String fullName;
    }

    @Data
    public static class LoginRequest {
        @Email
        private String email;
        @NotBlank
        private String password;
    }

    @Data
    public static class AuthResponse {
        private final String token;
        private final String role;
        private final String email;
    }
}
