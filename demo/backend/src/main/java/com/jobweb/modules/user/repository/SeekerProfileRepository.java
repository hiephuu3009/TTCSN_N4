package com.jobweb.modules.user.repository;

import com.jobweb.modules.user.entity.SeekerProfile;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SeekerProfileRepository extends JpaRepository<SeekerProfile, Long> {
}
