package com.jobweb.modules.job.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "VIECLAMDALUU")
public class SavedJob {

    @EmbeddedId
    private SavedJobId id;

    @Column(name = "NgayLuu", nullable = false, updatable = false)
    private LocalDateTime savedAt;

    public SavedJob() {
    }

    public SavedJob(Long seekerId, Long jobId) {
        this.id = new SavedJobId(seekerId, jobId);
    }

    @PrePersist
    protected void onCreate() {
        if (this.savedAt == null) {
            this.savedAt = LocalDateTime.now();
        }
    }

    public SavedJobId getId() {
        return id;
    }

    public void setId(SavedJobId id) {
        this.id = id;
    }

    public LocalDateTime getSavedAt() {
        return savedAt;
    }

    public void setSavedAt(LocalDateTime savedAt) {
        this.savedAt = savedAt;
    }
}
