package com.studycloud.api.controller;

import com.studycloud.api.config.CurrentUser;
import com.studycloud.api.dto.AuthDtos.AuthResponse;
import com.studycloud.api.dto.AuthDtos.LoginRequest;
import com.studycloud.api.dto.AuthDtos.RegisterRequest;
import com.studycloud.api.dto.Mapper;
import com.studycloud.api.entity.User;
import com.studycloud.api.repository.UserRepository;
import com.studycloud.api.security.JwtService;
import jakarta.validation.Valid;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
  private final UserRepository users;
  private final PasswordEncoder passwordEncoder;
  private final JwtService jwtService;

  public AuthController(UserRepository users, PasswordEncoder passwordEncoder, JwtService jwtService) {
    this.users = users;
    this.passwordEncoder = passwordEncoder;
    this.jwtService = jwtService;
  }

  @PostMapping("/register")
  @ResponseStatus(HttpStatus.CREATED)
  public AuthResponse register(@Valid @RequestBody RegisterRequest request) {
    String email = request.email().toLowerCase();
    if (users.existsByEmail(email)) {
      throw new ResponseStatusException(HttpStatus.CONFLICT, "An account with this email already exists");
    }

    User user = new User();
    user.setName(request.name().trim());
    user.setEmail(email);
    user.setPassword(passwordEncoder.encode(request.password()));
    users.save(user);

    return new AuthResponse(Mapper.user(user), jwtService.createToken(user));
  }

  @PostMapping("/login")
  public AuthResponse login(@Valid @RequestBody LoginRequest request) {
    User user = users.findByEmail(request.email().toLowerCase())
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));

    if (!passwordEncoder.matches(request.password(), user.getPassword())) {
      throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
    }

    return new AuthResponse(Mapper.user(user), jwtService.createToken(user));
  }

  @GetMapping("/me")
  public Map<String, Object> me(Authentication authentication) {
    return Map.of("user", Mapper.user(CurrentUser.from(authentication)));
  }
}
