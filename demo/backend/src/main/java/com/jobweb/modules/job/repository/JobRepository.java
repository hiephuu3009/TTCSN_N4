package com.jobweb.modules.job.repository;

import com.jobweb.modules.job.entity.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface JobRepository extends JpaRepository<Job, Long> {

    Optional<Job> findByIdAndDeletedAtIsNull(Long id);

    List<Job> findByEmployerIdAndDeletedAtIsNullOrderByUpdatedAtDescIdDesc(Long employerId);

    List<Job> findByEmployerIdOrderByUpdatedAtDescIdDesc(Long employerId);

    List<Job> findByDeletedAtIsNullOrderByUpdatedAtDescIdDesc();

    long countByEmployerIdAndDeletedAtIsNull(Long employerId);

    long countByIndustryIdAndDeletedAtIsNull(Long industryId);

    List<Job> findByDeletedAtIsNotNullOrderByDeletedAtDesc();

    List<Job> findByEmployerIdAndDeletedAtIsNotNullOrderByDeletedAtDesc(Long employerId);

    List<Job> findByDeletedAtBefore(LocalDateTime cutoff);

    /**
     * Danh sách tin đang mở công khai của 1 doanh nghiệp (APPROVED, chưa xóa, còn hạn, NTD đang ACTIVE).
     */
    @Query("""
            SELECT j FROM Job j, User u
            WHERE u.id = j.employerId
              AND j.employerId = :employerId
              AND j.status = com.jobweb.modules.job.entity.JobStatus.APPROVED
              AND j.deletedAt IS NULL
              AND j.deadline >= :today
              AND u.status = com.jobweb.modules.user.entity.UserStatus.ACTIVE
              AND u.deletedAt IS NULL
            ORDER BY j.createdAt DESC, j.id DESC
            """)
    List<Job> findPublicOpenByEmployer(@Param("employerId") Long employerId, @Param("today") LocalDate today);

    @Query("""
            SELECT COUNT(j) FROM Job j, User u
            WHERE u.id = j.employerId
              AND j.status = com.jobweb.modules.job.entity.JobStatus.APPROVED
              AND j.deletedAt IS NULL
              AND j.deadline >= :today
              AND u.status = com.jobweb.modules.user.entity.UserStatus.ACTIVE
              AND u.deletedAt IS NULL
            """)
    long countPublicOpen(@Param("today") LocalDate today);

    @Query("""
            SELECT COUNT(j) FROM Job j, User u
            WHERE u.id = j.employerId
              AND j.status = com.jobweb.modules.job.entity.JobStatus.APPROVED
              AND j.deletedAt IS NULL
              AND j.deadline >= :today
              AND j.createdAt >= :since
              AND u.status = com.jobweb.modules.user.entity.UserStatus.ACTIVE
              AND u.deletedAt IS NULL
            """)
    long countPublicOpenCreatedSince(@Param("today") LocalDate today, @Param("since") LocalDateTime since);

    @Query("""
            SELECT COUNT(DISTINCT j.employerId) FROM Job j, User u
            WHERE u.id = j.employerId
              AND j.status = com.jobweb.modules.job.entity.JobStatus.APPROVED
              AND j.deletedAt IS NULL
              AND j.deadline >= :today
              AND u.status = com.jobweb.modules.user.entity.UserStatus.ACTIVE
              AND u.deletedAt IS NULL
            """)
    long countHiringCompanies(@Param("today") LocalDate today);

    @Query("""
            SELECT DISTINCT j.experienceReq FROM Job j, User u
            WHERE u.id = j.employerId
              AND j.status = com.jobweb.modules.job.entity.JobStatus.APPROVED
              AND j.deletedAt IS NULL
              AND j.deadline >= :today
              AND j.experienceReq IS NOT NULL
              AND u.status = com.jobweb.modules.user.entity.UserStatus.ACTIVE
              AND u.deletedAt IS NULL
            ORDER BY j.experienceReq ASC
            """)
    List<String> findPublicExperienceOptions(@Param("today") LocalDate today);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("UPDATE Job j SET j.viewCount = j.viewCount + 1 WHERE j.id = :id")
    int incrementViewCount(@Param("id") Long id);
}
