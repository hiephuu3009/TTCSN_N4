package com.jobweb.modules.cv.entity;

import com.jobweb.modules.cv.dto.CvContent;
import jakarta.persistence.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;

@Entity
@Table(name = "CV")
public class Cv {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "MaCV")
    private Long id;

    @Column(name = "MaUV", nullable = false)
    private Long seekerId;

    @Column(name = "TenCV", nullable = false, length = 180)
    private String title;

    @Enumerated(EnumType.STRING)
    @Column(name = "LoaiCV", nullable = false, length = 20)
    private CvType cvType;

    @Column(name = "MaMau", nullable = false, length = 10)
    private String templateCode = "t0";

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "NoiDungJSON", columnDefinition = "JSON")
    private CvContent contentJson;

    @Column(name = "DuongDanFile", length = 500)
    private String fileUrl;

    @Column(name = "TenTep", length = 255)
    private String fileName;

    @Column(name = "MacDinh", nullable = false)
    private boolean isDefault = false;

    @Column(name = "CongKhai", nullable = false)
    private boolean isPublic = false;

    @Column(name = "NgayXoa")
    private LocalDateTime deletedAt;

    @Column(name = "NgayTao", nullable = false, updatable = false)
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
        if (this.templateCode == null || this.templateCode.isBlank()) {
            this.templateCode = "t0";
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

    public Long getSeekerId() {
        return seekerId;
    }

    public void setSeekerId(Long seekerId) {
        this.seekerId = seekerId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public CvType getCvType() {
        return cvType;
    }

    public void setCvType(CvType cvType) {
        this.cvType = cvType;
    }

    public String getTemplateCode() {
        return templateCode;
    }

    public void setTemplateCode(String templateCode) {
        this.templateCode = templateCode;
    }

    public CvContent getContentJson() {
        return contentJson;
    }

    public void setContentJson(CvContent contentJson) {
        this.contentJson = contentJson;
    }

    public String getFileUrl() {
        return fileUrl;
    }

    public void setFileUrl(String fileUrl) {
        this.fileUrl = fileUrl;
    }

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public boolean isDefault() {
        return isDefault;
    }

    public void setDefault(boolean aDefault) {
        isDefault = aDefault;
    }

    public boolean isPublic() {
        return isPublic;
    }

    public void setPublic(boolean aPublic) {
        isPublic = aPublic;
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
