package com.studycloud.api.config;

import com.studycloud.api.entity.User;
import com.studycloud.api.security.AuthUser;
import org.springframework.security.core.Authentication;

public final class CurrentUser {
  private CurrentUser() {}

  public static User from(Authentication authentication) {
    return ((AuthUser) authentication.getPrincipal()).user();
  }
}
