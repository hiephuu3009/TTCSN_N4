package com.jobweb.modules.cv.repository;

import com.jobweb.modules.cv.entity.Cv;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface CvRepository extends JpaRepository<Cv, Long> {

    List<Cv> findBySeekerIdAndDeletedAtIsNullOrderByIsDefaultDescUpdatedAtDescIdDesc(Long seekerId);

    Optional<Cv> findByIdAndDeletedAtIsNull(Long id);

    long countBySeekerIdAndDeletedAtIsNull(Long seekerId);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("UPDATE Cv c SET c.isDefault = false WHERE c.seekerId = :seekerId AND c.deletedAt IS NULL AND c.isDefault = true")
    int clearDefaultForSeeker(@Param("seekerId") Long seekerId);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("UPDATE Cv c SET c.isDefault = false WHERE c.seekerId = :seekerId AND c.id <> :excludeId AND c.deletedAt IS NULL AND c.isDefault = true")
    int clearDefaultForSeekerExcept(@Param("seekerId") Long seekerId, @Param("excludeId") Long excludeId);

    @Query("""
            SELECT c FROM Cv c, User u
            WHERE u.id = c.seekerId
              AND c.isPublic = true
              AND c.deletedAt IS NULL
              AND u.status = com.jobweb.modules.user.entity.UserStatus.ACTIVE
              AND u.deletedAt IS NULL
            ORDER BY c.updatedAt DESC, c.id DESC
            """)
    List<Cv> findPublicTalents();

    List<Cv> findByDeletedAtIsNotNullOrderByDeletedAtDesc();

    List<Cv> findBySeekerIdAndDeletedAtIsNotNullOrderByDeletedAtDesc(Long seekerId);

    List<Cv> findByDeletedAtBefore(java.time.LocalDateTime cutoff);

    List<Cv> findBySeekerId(Long seekerId);
}
