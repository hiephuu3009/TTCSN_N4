package com.jobweb.modules.job.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class SavedJobId implements Serializable {

    @Column(name = "seeker_id", nullable = false)
    private Long seekerId;

    @Column(name = "job_id", nullable = false)
    private Long jobId;

    public SavedJobId() {
    }

    public SavedJobId(Long seekerId, Long jobId) {
        this.seekerId = seekerId;
        this.jobId = jobId;
    }

    public Long getSeekerId() {
        return seekerId;
    }

    public void setSeekerId(Long seekerId) {
        this.seekerId = seekerId;
    }

    public Long getJobId() {
        return jobId;
    }

    public void setJobId(Long jobId) {
        this.jobId = jobId;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof SavedJobId that)) return false;
        return Objects.equals(seekerId, that.seekerId) && Objects.equals(jobId, that.jobId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(seekerId, jobId);
    }
}
