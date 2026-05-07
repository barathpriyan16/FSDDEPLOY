package com.studycloud.api.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.Instant;
import java.util.List;

public record NoteResponse(
    String id,
    String title,
    String subject,
    String description,
    @JsonProperty("file_url") String fileUrl,
    List<String> tags,
    @JsonProperty("user_id") String userId,
    Integer views,
    @JsonProperty("created_at") Instant createdAt,
    @JsonProperty("author_name") String authorName,
    @JsonProperty("file_name") String fileName,
    @JsonProperty("file_mime") String fileMime,
    @JsonProperty("file_size") Integer fileSize,
    Double score
) {}
