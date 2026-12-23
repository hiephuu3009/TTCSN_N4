package com.jobweb.modules.job.entity;

import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "TINTUYENDUNG")
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "MaTin")
    private Long id;

    @Column(name = "MaNhaTuyenDung", nullable = false)
    private Long employerId;

    @Column(name = "MaNganhNghe")
    private Long industryId;

    @Column(name = "TieuDe", nullable = false, length = 200)
    private String title;

    @Column(name = "DiaDiem", nullable = false, length = 120)
    private String location;

    @Column(name = "LoaiHinh", nullable = false, length = 60)
    private String workType;

    @Column(name = "CapBac", nullable = false, length = 60)
    private String level;

    @Column(name = "KinhNghiem", length = 60)
    private String experienceReq;

    @Column(name = "SoLuongTuyen", nullable = false)
    private int quantity = 1;

    @Column(name = "SoLuongDaTuyen", nullable = false)
    private int hiredCount = 0;

    @Column(name = "LuongToiThieu", nullable = false, precision = 15, scale = 2)
    private BigDecimal salaryMin;

    @Column(name = "LuongToiDa", nullable = false, precision = 15, scale = 2)
    private BigDecimal salaryMax;

    @Column(name = "NoiDung", nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "YeuCau", nullable = false, columnDefinition = "TEXT")
    private String requirements;

    @Column(name = "QuyenLoi", columnDefinition = "TEXT")
    private String benefits;

    @Column(name = "HanNopHoSo", nullable = false)
    private LocalDate deadline;

    @Enumerated(EnumType.STRING)
    @Column(name = "TrangThai", nullable = false, length = 20)
    private JobStatus status = JobStatus.DRAFT;

    @Column(name = "LyDoKiemDuyet", length = 500)
    private String moderationReason;

    @Column(name = "LuotXem", nullable = false)
    private long viewCount = 0L;

    @Column(name = "NgayXoa")
    private LocalDateTime deletedAt;

    @Column(name = "NgayDang", nullable = false, updatable = false)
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
            this.status = JobStatus.DRAFT;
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

    public Long getEmployerId() {
        return employerId;
    }

    public void setEmployerId(Long employerId) {
        this.employerId = employerId;
    }

    public Long getIndustryId() {
        return industryId;
    }

    public void setIndustryId(Long industryId) {
        this.industryId = industryId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getWorkType() {
        return workType;
    }

    public void setWorkType(String workType) {
        this.workType = workType;
    }

    public String getLevel() {
        return level;
    }

    public void setLevel(String level) {
        this.level = level;
    }

    public String getExperienceReq() {
        return experienceReq;
    }

    public void setExperienceReq(String experienceReq) {
        this.experienceReq = experienceReq;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public int getHiredCount() {
        return hiredCount;
    }

    public void setHiredCount(int hiredCount) {
        this.hiredCount = Math.max(0, hiredCount);
    }

    public int getRemainingQuantity() {
        return Math.max(0, this.quantity - this.hiredCount);
    }

    public boolean isFilled() {
        return this.hiredCount >= this.quantity;
    }

    public BigDecimal getSalaryMin() {
        return salaryMin;
    }

    public void setSalaryMin(BigDecimal salaryMin) {
        this.salaryMin = salaryMin;
    }

    public BigDecimal getSalaryMax() {
        return salaryMax;
    }

    public void setSalaryMax(BigDecimal salaryMax) {
        this.salaryMax = salaryMax;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getRequirements() {
        return requirements;
    }

    public void setRequirements(String requirements) {
        this.requirements = requirements;
    }

    public String getBenefits() {
        return benefits;
    }

    public void setBenefits(String benefits) {
        this.benefits = benefits;
    }

    public LocalDate getDeadline() {
        return deadline;
    }

    public void setDeadline(LocalDate deadline) {
        this.deadline = deadline;
    }

    public JobStatus getStatus() {
        return status;
    }

    public void setStatus(JobStatus status) {
        this.status = status;
    }

    public String getModerationReason() {
        return moderationReason;
    }

    public void setModerationReason(String moderationReason) {
        this.moderationReason = moderationReason;
    }

    public long getViewCount() {
        return viewCount;
    }

    public void setViewCount(long viewCount) {
        this.viewCount = viewCount;
    }

    public LocalDateTime getDeletedAt() {
        return deletedAt;
    }

    public void setDeletedAt(LocalDateTime deletedAt) {
        this.deletedAt = deletedAt;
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
