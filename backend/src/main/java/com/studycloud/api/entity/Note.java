package com.studycloud.api.entity;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "notes")
public class Note {
  @Id
  @Column(length = 36)
  private String id = UUID.randomUUID().toString();

  @Column(nullable = false, length = 220)
  private String title;

  @Column(nullable = false, length = 120)
  private String subject;

  @Column(nullable = false, columnDefinition = "TEXT")
  private String description;

  @Column(name = "file_url", nullable = false, columnDefinition = "TEXT")
  private String fileUrl;

  @Lob
  @Basic(fetch = FetchType.LAZY)
  @Column(name = "file_data", columnDefinition = "LONGBLOB")
  private byte[] fileData;

  @Column(name = "file_name", length = 255)
  private String fileName;

  @Column(name = "file_mime", nullable = false, length = 120)
  private String fileMime = "application/pdf";

  @Column(name = "file_size")
  private Integer fileSize;

  @Column(nullable = false, columnDefinition = "JSON")
  private String tags = "[]";

  @ManyToOne
  @JoinColumn(name = "user_id", nullable = false)
  private User user;

  @Column(nullable = false)
  private Integer views = 0;

  @Column(name = "created_at", nullable = false, updatable = false, insertable = false)
  private Instant createdAt;

  public String getId() {
    return id;
  }

  public void setId(String id) {
    this.id = id;
  }

  public String getTitle() {
    return title;
  }

  public void setTitle(String title) {
    this.title = title;
  }

  public String getSubject() {
    return subject;
  }

  public void setSubject(String subject) {
    this.subject = subject;
  }

  public String getDescription() {
    return description;
  }

  public void setDescription(String description) {
    this.description = description;
  }

  public String getFileUrl() {
    return fileUrl;
  }

  public void setFileUrl(String fileUrl) {
    this.fileUrl = fileUrl;
  }

  public byte[] getFileData() {
    return fileData;
  }

  public void setFileData(byte[] fileData) {
    this.fileData = fileData;
  }

  public String getFileName() {
    return fileName;
  }

  public void setFileName(String fileName) {
    this.fileName = fileName;
  }

  public String getFileMime() {
    return fileMime;
  }

  public void setFileMime(String fileMime) {
    this.fileMime = fileMime;
  }

  public Integer getFileSize() {
    return fileSize;
  }

  public void setFileSize(Integer fileSize) {
    this.fileSize = fileSize;
  }

  public String getTags() {
    return tags;
  }

  public void setTags(String tags) {
    this.tags = tags;
  }

  public User getUser() {
    return user;
  }

  public void setUser(User user) {
    this.user = user;
  }

  public Integer getViews() {
    return views;
  }

  public void setViews(Integer views) {
    this.views = views;
  }

  public Instant getCreatedAt() {
    return createdAt;
  }
}
