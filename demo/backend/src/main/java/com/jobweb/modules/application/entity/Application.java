package com.jobweb.modules.application.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;
import java.util.Map;

@Entity
@Table(name = "UNGTUYEN")
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "MaUngTuyen")
    private Long id;

    @Column(name = "MaTin", nullable = false)
    private Long jobId;

    @Column(name = "MaUV", nullable = false)
    private Long seekerId;

    @Column(name = "MaCV")
    private Long cvId;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "BanChupCVJSON", nullable = false, columnDefinition = "JSON")
    private Map<String, Object> cvSnapshotJson;

    @Column(name = "ThuGioiThieu", columnDefinition = "TEXT")
    private String coverLetter;

    @Enumerated(EnumType.STRING)
    @Column(name = "TrangThai", nullable = false, length = 20)
    private ApplicationStatus status = ApplicationStatus.SUBMITTED;

    @Column(name = "PhanHoiNhaTuyenDung", columnDefinition = "TEXT")
    private String employerFeedback;

    @Column(name = "ThoiGianPhongVan")
    private LocalDateTime interviewTime;

    @Column(name = "DiaDiemPhongVan", length = 255)
    private String interviewLocation;

    @Column(name = "NgayUngTuyen", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "NgayCapNhat", nullable = false)
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        if (this.createdAt == null) {
            this.createdAt = now;
        }
        this.updatedAt = now;
        if (this.status == null) {
            this.status = ApplicationStatus.SUBMITTED;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getJobId() {
        return jobId;
    }

    public void setJobId(Long jobId) {
        this.jobId = jobId;
    }

    public Long getSeekerId() {
        return seekerId;
    }

    public void setSeekerId(Long seekerId) {
        this.seekerId = seekerId;
    }

    public Long getCvId() {
        return cvId;
    }

    public void setCvId(Long cvId) {
        this.cvId = cvId;
    }

    public Map<String, Object> getCvSnapshotJson() {
        return cvSnapshotJson;
    }

    public void setCvSnapshotJson(Map<String, Object> cvSnapshotJson) {
        this.cvSnapshotJson = cvSnapshotJson;
    }

    public String getCoverLetter() {
        return coverLetter;
    }

    public void setCoverLetter(String coverLetter) {
        this.coverLetter = coverLetter;
    }

    public ApplicationStatus getStatus() {
        return status;
    }

    public void setStatus(ApplicationStatus status) {
        this.status = status;
    }

    public String getEmployerFeedback() {
        return employerFeedback;
    }

    public void setEmployerFeedback(String employerFeedback) {
        this.employerFeedback = employerFeedback;
    }

    public LocalDateTime getInterviewTime() {
        return interviewTime;
    }

    public void setInterviewTime(LocalDateTime interviewTime) {
        this.interviewTime = interviewTime;
    }

    public String getInterviewLocation() {
        return interviewLocation;
    }

    public void setInterviewLocation(String interviewLocation) {
        this.interviewLocation = interviewLocation;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
