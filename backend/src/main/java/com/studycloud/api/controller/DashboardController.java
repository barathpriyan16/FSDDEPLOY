package com.studycloud.api.controller;

import com.studycloud.api.config.CurrentUser;
import com.studycloud.api.dto.Mapper;
import com.studycloud.api.entity.Note;
import com.studycloud.api.entity.User;
import com.studycloud.api.repository.FavoriteRepository;
import com.studycloud.api.repository.NoteRepository;
import com.studycloud.api.service.RecommendationService;
import java.util.List;
import java.util.Map;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
  private final NoteRepository notes;
  private final FavoriteRepository favorites;
  private final RecommendationService recommendationService;

  public DashboardController(NoteRepository notes, FavoriteRepository favorites, RecommendationService recommendationService) {
    this.notes = notes;
    this.favorites = favorites;
    this.recommendationService = recommendationService;
  }

  @GetMapping
  public Map<String, Object> dashboard(Authentication authentication) {
    User user = CurrentUser.from(authentication);
    List<Note> recent = notes.findTop6ByOrderByCreatedAtDesc();
    Note seed = recent.isEmpty() ? null : recent.get(0);
    List<Note> candidates = seed == null ? List.of() : notes.findTop100ByIdNotOrderByCreatedAtDesc(seed.getId());

    return Map.of(
        "recent", recent.stream().map(Mapper::note).toList(),
        "recommended", seed == null ? List.of() : recommendationService.recommend(seed, candidates),
        "stats", Map.of(
            "uploads", notes.countByUserId(user.getId()),
            "favorites", favorites.countByUserId(user.getId()),
            "downloads", 0
        )
    );
  }
}
