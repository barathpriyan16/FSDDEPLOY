package com.studycloud.api.repository;

import com.studycloud.api.entity.Favorite;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FavoriteRepository extends JpaRepository<Favorite, String> {
  List<Favorite> findByUserIdOrderByCreatedAtDesc(String userId);

  Optional<Favorite> findByUserIdAndNoteId(String userId, String noteId);

  long countByUserId(String userId);
}
