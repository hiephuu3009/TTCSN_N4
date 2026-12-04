package com.jobweb.modules.chatbot.repository;

import com.jobweb.modules.chatbot.entity.ChatSession;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ChatSessionRepository extends JpaRepository<ChatSession, String> {

    List<ChatSession> findTop20ByUserIdAndDeletedAtIsNullOrderByUpdatedAtDesc(Long userId);

    Optional<ChatSession> findByIdAndDeletedAtIsNull(String id);
}
