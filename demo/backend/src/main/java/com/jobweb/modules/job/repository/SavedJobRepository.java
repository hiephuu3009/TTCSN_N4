package com.jobweb.modules.job.repository;

import com.jobweb.modules.job.entity.SavedJob;
import com.jobweb.modules.job.entity.SavedJobId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface SavedJobRepository extends JpaRepository<SavedJob, SavedJobId> {

    List<SavedJob> findByIdSeekerIdOrderBySavedAtDesc(Long seekerId);

    boolean existsByIdSeekerIdAndIdJobId(Long seekerId, Long jobId);

    void deleteByIdSeekerIdAndIdJobId(Long seekerId, Long jobId);

    @Query("SELECT s.id.jobId FROM SavedJob s WHERE s.id.seekerId = :seekerId")
    List<Long> findJobIdsBySeekerId(@Param("seekerId") Long seekerId);
}
