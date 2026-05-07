package com.studycloud.api.service;

import com.studycloud.api.dto.Mapper;
import com.studycloud.api.dto.NoteResponse;
import com.studycloud.api.entity.Note;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class RecommendationService {
  private final RestClient restClient;
  private final String mlServiceUrl;

  public RecommendationService(RestClient.Builder builder, @Value("${app.ml-service-url}") String mlServiceUrl) {
    this.restClient = builder.build();
    this.mlServiceUrl = mlServiceUrl;
  }

  @SuppressWarnings("unchecked")
  public List<NoteResponse> recommend(Note seed, List<Note> candidates) {
    if (seed == null || candidates.isEmpty()) return List.of();

    try {
      Map<String, Object> body = Map.of(
          "note", Mapper.note(seed),
          "candidates", candidates.stream().map(Mapper::note).toList()
      );
      Map<String, Object> response = restClient.post().uri(mlServiceUrl).body(body).retrieve().body(Map.class);
      List<Map<String, Object>> recommendations = (List<Map<String, Object>>) response.getOrDefault("recommendations", List.of());
      return recommendations.stream()
          .map(item -> new NoteResponse(
              String.valueOf(item.get("id")),
              String.valueOf(item.get("title")),
              String.valueOf(item.get("subject")),
              String.valueOf(item.get("description")),
              String.valueOf(item.get("file_url")),
              item.get("tags") instanceof List<?> values ? values.stream().map(String::valueOf).toList() : List.of(),
              String.valueOf(item.get("user_id")),
              item.get("views") instanceof Number views ? views.intValue() : 0,
              null,
              item.get("author_name") == null ? null : String.valueOf(item.get("author_name")),
              item.get("file_name") == null ? null : String.valueOf(item.get("file_name")),
              item.get("file_mime") == null ? "application/pdf" : String.valueOf(item.get("file_mime")),
              item.get("file_size") instanceof Number size ? size.intValue() : null,
              item.get("score") instanceof Number score ? score.doubleValue() : null
          ))
          .toList();
    } catch (Exception ignored) {
      return candidates.stream()
          .filter(note -> seed.getSubject().equals(note.getSubject()))
          .sorted(Comparator.comparing(Note::getCreatedAt).reversed())
          .limit(4)
          .map(note -> Mapper.note(note, 0.5))
          .toList();
    }
  }
}
