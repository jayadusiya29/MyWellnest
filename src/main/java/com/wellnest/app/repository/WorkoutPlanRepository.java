package com.wellnest.app.repository;

import com.wellnest.app.model.WorkoutPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface WorkoutPlanRepository extends JpaRepository<WorkoutPlan, Long> {
    
    Optional<WorkoutPlan> findByUserIdAndTrainerId(Long userId, Long trainerId);
    
    Optional<WorkoutPlan> findByIdAndTrainerId(Long planId, Long trainerId);
    
    Optional<WorkoutPlan> findByUserId(Long userId);
}