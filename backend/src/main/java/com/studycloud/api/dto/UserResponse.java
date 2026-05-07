package com.studycloud.api.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.Instant;

public record UserResponse(
    String id,
    String name,
    String email,
    @JsonProperty("created_at") Instant createdAt
) {}
