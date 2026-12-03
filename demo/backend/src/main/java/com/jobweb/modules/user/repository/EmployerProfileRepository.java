package com.jobweb.modules.user.repository;

import com.jobweb.modules.user.entity.EmployerProfile;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployerProfileRepository extends JpaRepository<EmployerProfile, Long> {

    boolean existsByTaxCode(String taxCode);

    boolean existsByTaxCodeAndUserIdNot(String taxCode, Long userId);
}
