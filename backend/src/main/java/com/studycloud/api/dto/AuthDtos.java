package com.studycloud.api.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public class AuthDtos {
  public record RegisterRequest(@NotBlank String name, @Email @NotBlank String email, @NotBlank String password) {}

  public record LoginRequest(@Email @NotBlank String email, @NotBlank String password) {}

  public record AuthResponse(UserResponse user, String token) {}
}
