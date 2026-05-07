package com.studycloud.api.security;

import com.studycloud.api.entity.User;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Date;
import javax.crypto.SecretKey;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class JwtService {
  private final SecretKey key;

  public JwtService(@Value("${app.jwt-secret}") String secret) {
    this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
  }

  public String createToken(User user) {
    Instant now = Instant.now();
    return Jwts.builder()
        .subject(user.getId())
        .claim("email", user.getEmail())
        .claim("name", user.getName())
        .issuedAt(Date.from(now))
        .expiration(Date.from(now.plusSeconds(7 * 24 * 60 * 60)))
        .signWith(key)
        .compact();
  }

  public String userId(String token) {
    return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload().getSubject();
  }
}
