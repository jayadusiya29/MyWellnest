package com.wellnest.app.repository;

import com.wellnest.app.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User , Long> {
    boolean existsByEmail(String email);

    Optional<User> findByEmail(String email);

    Optional<User> findByResetToken(String resetToken);

    List<User> findBySelectedTrainer_User_EmailOrderByCreatedAtDesc(String trainerEmail);
    
    // Alternative query method for testing
    List<User> findBySelectedTrainerIdOrderByCreatedAtDesc(Long trainerId);
    
    // Query by trainer's own email field
    List<User> findBySelectedTrainer_EmailOrderByCreatedAtDesc(String trainerEmail);
}
