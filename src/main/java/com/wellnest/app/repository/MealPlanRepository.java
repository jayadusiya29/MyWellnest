package com.wellnest.app.repository;

import com.wellnest.app.model.MealPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface MealPlanRepository extends JpaRepository<MealPlan, Long> {
    
    Optional<MealPlan> findByUserIdAndTrainerId(Long userId, Long trainerId);
    
    Optional<MealPlan> findByIdAndTrainerId(Long planId, Long trainerId);
    
    Optional<MealPlan> findByUserId(Long userId);
}