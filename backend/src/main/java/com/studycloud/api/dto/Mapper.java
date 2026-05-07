package com.studycloud.api.dto;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.studycloud.api.entity.Note;
import com.studycloud.api.entity.User;
import java.util.List;

public final class Mapper {
  private static final ObjectMapper OBJECT_MAPPER = new ObjectMapper();

  private Mapper() {}

  public static UserResponse user(User user) {
    return new UserResponse(user.getId(), user.getName(), user.getEmail(), user.getCreatedAt());
  }

  public static NoteResponse note(Note note) {
    return note(note, null);
  }

  public static NoteResponse note(Note note, Double score) {
    return new NoteResponse(
        note.getId(),
        note.getTitle(),
        note.getSubject(),
        note.getDescription(),
        note.getFileUrl(),
        tags(note.getTags()),
        note.getUser().getId(),
        note.getViews(),
        note.getCreatedAt(),
        note.getUser().getName(),
        note.getFileName(),
        note.getFileMime(),
        note.getFileSize(),
        score
    );
  }

  public static List<String> tags(String json) {
    try {
      return OBJECT_MAPPER.readValue(json == null ? "[]" : json, new TypeReference<>() {});
    } catch (Exception ignored) {
      return List.of();
    }
  }

  public static String tagsJson(String tags) {
    try {
      List<String> values = tags == null || tags.isBlank()
          ? List.of()
          : List.of(tags.split(",")).stream().map(String::trim).filter(value -> !value.isBlank()).toList();
      return OBJECT_MAPPER.writeValueAsString(values);
    } catch (Exception ignored) {
      return "[]";
    }
  }
}
