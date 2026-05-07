package com.studycloud.api.controller;

import com.studycloud.api.config.CurrentUser;
import com.studycloud.api.dto.Mapper;
import com.studycloud.api.entity.Favorite;
import com.studycloud.api.entity.Note;
import com.studycloud.api.entity.User;
import com.studycloud.api.repository.FavoriteRepository;
import com.studycloud.api.repository.NoteRepository;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/favorites")
public class FavoriteController {
  private final FavoriteRepository favorites;
  private final NoteRepository notes;

  public FavoriteController(FavoriteRepository favorites, NoteRepository notes) {
    this.favorites = favorites;
    this.notes = notes;
  }

  @GetMapping
  public Map<String, Object> list(Authentication authentication) {
    User user = CurrentUser.from(authentication);
    return Map.of("notes", favorites.findByUserIdOrderByCreatedAtDesc(user.getId()).stream()
        .map(Favorite::getNote)
        .map(Mapper::note)
        .toList());
  }

  @PostMapping("/{noteId}")
  @ResponseStatus(HttpStatus.CREATED)
  public Map<String, Object> toggle(@PathVariable String noteId, Authentication authentication) {
    User user = CurrentUser.from(authentication);
    return favorites.findByUserIdAndNoteId(user.getId(), noteId)
        .map(existing -> {
          favorites.delete(existing);
          return Map.<String, Object>of("saved", false);
        })
        .orElseGet(() -> {
          Note note = notes.findById(noteId).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Note not found"));
          Favorite favorite = new Favorite();
          favorite.setUser(user);
          favorite.setNote(note);
          favorites.save(favorite);
          return Map.<String, Object>of("saved", true);
        });
  }
}
