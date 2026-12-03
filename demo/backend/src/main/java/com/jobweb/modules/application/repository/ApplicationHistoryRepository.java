package com.jobweb.modules.application.repository;

import com.jobweb.modules.application.entity.ApplicationHistory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Collection;
import java.util.List;

public interface ApplicationHistoryRepository extends JpaRepository<ApplicationHistory, Long> {

    List<ApplicationHistory> findByApplicationIdOrderByCreatedAtAscIdAsc(Long applicationId);

    List<ApplicationHistory> findByApplicationIdInOrderByCreatedAtAscIdAsc(Collection<Long> applicationIds);
}
