package com.studycloud.api.controller;

import com.studycloud.api.config.CurrentUser;
import com.studycloud.api.dto.Mapper;
import com.studycloud.api.entity.User;
import com.studycloud.api.repository.FavoriteRepository;
import com.studycloud.api.repository.NoteRepository;
import java.util.Map;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {
  private final NoteRepository notes;
  private final FavoriteRepository favorites;

  public ProfileController(NoteRepository notes, FavoriteRepository favorites) {
    this.notes = notes;
    this.favorites = favorites;
  }

  @GetMapping
  public Map<String, Object> profile(Authentication authentication) {
    User user = CurrentUser.from(authentication);
    long uploads = notes.countByUserId(user.getId());
    long saved = favorites.countByUserId(user.getId());

    return Map.of(
        "stats", Map.of("uploads", uploads, "favorites", saved, "activity", uploads + saved),
        "uploads", notes.findTop12ByUserIdOrderByCreatedAtDesc(user.getId()).stream().map(Mapper::note).toList()
    );
  }
}
