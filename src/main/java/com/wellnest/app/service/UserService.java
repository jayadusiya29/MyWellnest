package com.wellnest.app.service;

import com.wellnest.app.dto.MealPlanResponse;
import com.wellnest.app.dto.MealPlanRequest;
import com.wellnest.app.dto.UserPlansResponse;
import com.wellnest.app.dto.WorkoutPlanResponse;
import com.wellnest.app.dto.WorkoutPlanRequest;
import com.wellnest.app.model.MealPlan;
import com.wellnest.app.model.User;
import com.wellnest.app.model.WorkoutPlan;
import com.wellnest.app.repository.MealPlanRepository;
import com.wellnest.app.repository.UserRepository;
import com.wellnest.app.repository.WorkoutPlanRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {
    private final UserRepository userRepo;
    private final MealPlanRepository mealPlanRepository;
    private final WorkoutPlanRepository workoutPlanRepository;
    private final ObjectMapper objectMapper;

    public UserService(UserRepository userRepository, MealPlanRepository mealPlanRepository, 
                      WorkoutPlanRepository workoutPlanRepository, ObjectMapper objectMapper) {
        this.userRepo = userRepository;
        this.mealPlanRepository = mealPlanRepository;
        this.workoutPlanRepository = workoutPlanRepository;
        this.objectMapper = objectMapper;
    }

    public boolean emailExists(String email){
        return userRepo.existsByEmail(email);
    }
    public User save(User user){
        return userRepo.save(user);
    }
    public Optional<User> findByEmail(String email){
        return userRepo.findByEmail(email);
    }

    public Optional<User> findByResetToken(String token){
        return userRepo.findByResetToken(token);
    }

    public Optional<User> findById(Long id) {
        return userRepo.findById(id);
    }

    public User updateTargetWeight(String email, Double targetWeightKg) {
        User user = userRepo.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        user.setTargetWeightKg(targetWeightKg);
        return userRepo.save(user);
    }

    public UserPlansResponse getUserPlans(String userEmail) {
        User user = userRepo.findByEmail(userEmail).orElseThrow(() -> new RuntimeException("User not found"));
        
        MealPlanResponse mealPlanResponse = null;
        WorkoutPlanResponse workoutPlanResponse = null;
        String trainerName = null;

        // Get meal plan if exists - use explicit repository query to get fresh data
        MealPlan mealPlan = mealPlanRepository.findByUserId(user.getId()).orElse(null);
        if (mealPlan != null) {
            List<MealPlanRequest.MealItem> meals = null;
            try {
                if (mealPlan.getMealsData() != null && !mealPlan.getMealsData().isEmpty()) {
                    meals = objectMapper.readValue(mealPlan.getMealsData(), 
                        objectMapper.getTypeFactory().constructCollectionType(List.class, MealPlanRequest.MealItem.class));
                }
            } catch (Exception e) {
                System.err.println("Failed to deserialize meals data: " + e.getMessage());
            }
            
            mealPlanResponse = new MealPlanResponse(
                    mealPlan.getId(),
                    mealPlan.getName(),
                    mealPlan.getDescription(),
                    mealPlan.getDurationDays(),
                    mealPlan.getInstructions(),
                    mealPlan.getTrainer().getName(),
                    mealPlan.getCreatedAt(),
                    mealPlan.getUpdatedAt(),
                    meals
            );
            trainerName = mealPlan.getTrainer().getName();
        }

        // Get workout plan if exists - use explicit repository query to get fresh data
        WorkoutPlan workoutPlan = workoutPlanRepository.findByUserId(user.getId()).orElse(null);
        if (workoutPlan != null) {
            List<WorkoutPlanRequest.ExerciseItem> exercises = null;
            try {
                if (workoutPlan.getExercisesData() != null && !workoutPlan.getExercisesData().isEmpty()) {
                    exercises = objectMapper.readValue(workoutPlan.getExercisesData(), 
                        objectMapper.getTypeFactory().constructCollectionType(List.class, WorkoutPlanRequest.ExerciseItem.class));
                }
            } catch (Exception e) {
                System.err.println("Failed to deserialize exercises data: " + e.getMessage());
            }
            
            workoutPlanResponse = new WorkoutPlanResponse(
                    workoutPlan.getId(),
                    workoutPlan.getName(),
                    workoutPlan.getDescription(),
                    workoutPlan.getDurationDays(),
                    workoutPlan.getInstructions(),
                    workoutPlan.getTrainer().getName(),
                    workoutPlan.getCreatedAt(),
                    workoutPlan.getUpdatedAt(),
                    exercises
            );
            if (trainerName == null) {
                trainerName = workoutPlan.getTrainer().getName();
            }
        }

        // If no plans but user has selected trainer, get trainer name
        if (trainerName == null && user.getSelectedTrainer() != null) {
            trainerName = user.getSelectedTrainer().getName();
        }

        return new UserPlansResponse(mealPlanResponse, workoutPlanResponse, trainerName);
    }
}
