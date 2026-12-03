package com.jobweb.modules.user.repository;

import com.jobweb.modules.user.entity.Role;
import com.jobweb.modules.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    boolean existsByUsernameIgnoreCase(String username);

    boolean existsByEmailIgnoreCase(String email);

    boolean existsByPhone(String phone);

    boolean existsByEmailIgnoreCaseAndIdNot(String email, Long id);

    boolean existsByPhoneAndIdNot(String phone, Long id);

    List<User> findByRoleAndDeletedAtIsNull(Role role);

    List<User> findByDeletedAtIsNullOrderByCreatedAtDescIdDesc();

    List<User> findByRoleAndDeletedAtIsNullOrderByCreatedAtDescIdDesc(Role role);

    @Query("""
            SELECT u FROM User u
            WHERE u.deletedAt IS NULL
              AND (LOWER(u.username) = LOWER(:identifier)
                   OR LOWER(u.email) = LOWER(:identifier)
                   OR u.phone = :identifier)
            """)
    Optional<User> findActiveByIdentifier(@Param("identifier") String identifier);

    Optional<User> findByIdAndDeletedAtIsNull(Long id);

    List<User> findByDeletedAtIsNotNullOrderByDeletedAtDesc();

    List<User> findByDeletedAtBefore(java.time.LocalDateTime cutoff);

    boolean existsByUsernameIgnoreCaseAndDeletedAtIsNullAndIdNot(String username, Long id);

    boolean existsByEmailIgnoreCaseAndDeletedAtIsNullAndIdNot(String email, Long id);

    boolean existsByPhoneAndDeletedAtIsNullAndIdNot(String phone, Long id);
}
