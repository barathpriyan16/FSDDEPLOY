package com.studycloud.api.controller;

import com.studycloud.api.config.CurrentUser;
import com.studycloud.api.dto.Mapper;
import com.studycloud.api.dto.NoteResponse;
import com.studycloud.api.entity.Note;
import com.studycloud.api.entity.User;
import com.studycloud.api.repository.NoteRepository;
import com.studycloud.api.service.RecommendationService;
import java.io.IOException;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/notes")
public class NoteController {
  private final NoteRepository notes;
  private final RecommendationService recommendationService;
  private final String apiPublicUrl;

  public NoteController(NoteRepository notes, RecommendationService recommendationService, @Value("${app.api-public-url}") String apiPublicUrl) {
    this.notes = notes;
    this.recommendationService = recommendationService;
    this.apiPublicUrl = apiPublicUrl;
  }

  @GetMapping
  public Map<String, Object> list(@RequestParam(defaultValue = "") String q, @RequestParam(defaultValue = "") String subject) {
    List<NoteResponse> result = notes.search(q, subject).stream().limit(80).map(Mapper::note).toList();
    return Map.of("notes", result);
  }

  @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
  public ResponseEntity<Map<String, Object>> create(
      @ModelAttribute UploadRequest request,
      Authentication authentication
  ) throws IOException {
    if (request.file() == null || request.file().isEmpty()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "PDF file is required");
    }
    if (request.title() == null || request.title().isBlank() || request.subject() == null || request.subject().isBlank()
        || request.description() == null || request.description().isBlank()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Title, subject, and description are required");
    }

    User user = CurrentUser.from(authentication);
    Note note = new Note();
    note.setTitle(request.title().trim());
    note.setSubject(request.subject());
    note.setDescription(request.description().trim());
    note.setTags(Mapper.tagsJson(request.tags()));
    note.setUser(user);
    note.setFileData(request.file().getBytes());
    note.setFileName(request.file().getOriginalFilename());
    note.setFileMime(request.file().getContentType() == null ? "application/pdf" : request.file().getContentType());
    note.setFileSize((int) request.file().getSize());
    note.setFileUrl(apiPublicUrl + "/api/notes/" + note.getId() + "/file");
    notes.save(note);

    return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("note", Mapper.note(note)));
  }

  @GetMapping("/{id}")
  public Map<String, Object> detail(@PathVariable String id) {
    Note note = notes.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Note not found"));
    List<Note> candidates = notes.findTop100ByIdNotOrderByCreatedAtDesc(note.getId());
    return Map.of("note", Mapper.note(note), "related", recommendationService.recommend(note, candidates));
  }

  @GetMapping("/{id}/file")
  public ResponseEntity<ByteArrayResource> file(@PathVariable String id) {
    Note note = notes.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Note not found"));
    if (note.getFileData() == null) {
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "PDF file not found in SQL storage");
    }

    return ResponseEntity.ok()
        .contentType(MediaType.parseMediaType(note.getFileMime() == null ? "application/pdf" : note.getFileMime()))
        .contentLength(note.getFileData().length)
        .header("Cross-Origin-Resource-Policy", "cross-origin")
        .header(HttpHeaders.CONTENT_DISPOSITION, ContentDisposition.inline()
            .filename(note.getFileName() == null ? note.getTitle() + ".pdf" : note.getFileName())
            .build()
            .toString())
        .body(new ByteArrayResource(note.getFileData()));
  }

  @DeleteMapping("/{id}")
  public Map<String, Object> delete(@PathVariable String id, Authentication authentication) {
    Note note = notes.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Note not found"));
    if (!note.getUser().getId().equals(CurrentUser.from(authentication).getId())) {
      throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can delete only notes that you uploaded");
    }
    notes.delete(note);
    return Map.of("deleted", true, "id", id);
  }

  public record UploadRequest(String title, String subject, String description, String tags, MultipartFile file) {}
}
