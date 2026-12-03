package com.jobweb.modules.application.repository;

import com.jobweb.modules.application.entity.Application;
import com.jobweb.modules.application.entity.ApplicationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Collection;
import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, Long> {

    boolean existsByCvIdAndStatusIn(Long cvId, Collection<ApplicationStatus> statuses);

    long countByCvIdAndStatusIn(Long cvId, Collection<ApplicationStatus> statuses);

    boolean existsBySeekerIdAndJobIdAndStatusNot(Long seekerId, Long jobId, ApplicationStatus status);

    @Query("SELECT a.jobId FROM Application a WHERE a.seekerId = :seekerId AND a.status <> :excludedStatus")
    List<Long> findJobIdsBySeekerIdAndStatusNot(
            @Param("seekerId") Long seekerId,
            @Param("excludedStatus") ApplicationStatus excludedStatus
    );

    long countByJobId(Long jobId);

    long countBySeekerId(Long seekerId);

    @Query("SELECT COUNT(a) FROM Application a, Job j WHERE a.jobId = j.id AND j.employerId = :employerId")
    long countByEmployerId(@Param("employerId") Long employerId);

    @Query("SELECT a.jobId, COUNT(a) FROM Application a WHERE a.jobId IN :jobIds GROUP BY a.jobId")
    List<Object[]> countGroupByJobIdIn(@Param("jobIds") Collection<Long> jobIds);

    List<Application> findBySeekerIdOrderByUpdatedAtDescIdDesc(Long seekerId);

    List<Application> findBySeekerIdAndStatusOrderByUpdatedAtDescIdDesc(Long seekerId, ApplicationStatus status);

    List<Application> findByJobIdInOrderByCreatedAtDescIdDesc(Collection<Long> jobIds);

    List<Application> findByJobIdInAndStatusOrderByCreatedAtDescIdDesc(Collection<Long> jobIds, ApplicationStatus status);

    List<Application> findByJobIdOrderByCreatedAtDescIdDesc(Long jobId);

    List<Application> findByJobIdAndStatusOrderByCreatedAtDescIdDesc(Long jobId, ApplicationStatus status);
}
