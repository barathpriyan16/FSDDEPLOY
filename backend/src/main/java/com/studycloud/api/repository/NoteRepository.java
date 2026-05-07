package com.studycloud.api.repository;

import com.studycloud.api.entity.Note;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface NoteRepository extends JpaRepository<Note, String> {
  List<Note> findTop80ByOrderByCreatedAtDesc();

  List<Note> findTop100ByIdNotOrderByCreatedAtDesc(String id);

  List<Note> findTop6ByOrderByCreatedAtDesc();

  List<Note> findTop12ByUserIdOrderByCreatedAtDesc(String userId);

  long countByUserId(String userId);

  @Query("""
      SELECT n FROM Note n
      WHERE (:subject IS NULL OR :subject = '' OR n.subject = :subject)
      AND (:q IS NULL OR :q = '' OR LOWER(n.title) LIKE LOWER(CONCAT('%', :q, '%'))
        OR LOWER(n.description) LIKE LOWER(CONCAT('%', :q, '%'))
        OR LOWER(n.tags) LIKE LOWER(CONCAT('%', :q, '%')))
      ORDER BY n.createdAt DESC
      """)
  List<Note> search(@Param("q") String q, @Param("subject") String subject);
}
