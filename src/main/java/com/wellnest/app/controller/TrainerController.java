package com.wellnest.app.controller;

import com.wellnest.app.dto.*;
import com.wellnest.app.service.TrainerService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/trainers")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class TrainerController {

    private final TrainerService trainerService;

    public TrainerController(TrainerService trainerService) {
        this.trainerService = trainerService;
    }

    // GET /api/trainers - Get all trainers
    @GetMapping
    public ResponseEntity<List<TrainerResponse>> getAllTrainers() {
        List<TrainerResponse> trainers = trainerService.getAllTrainers();
        return ResponseEntity.ok(trainers);
    }

    // GET /api/trainers/match - Match trainers based on goal and location filters
    @GetMapping("/match")
    public ResponseEntity<List<TrainerResponse>> matchTrainers(
            @RequestParam(required = false, defaultValue = "All") String goal,
            @RequestParam(required = false, defaultValue = "Any") String location) {
        List<TrainerResponse> trainers = trainerService.matchTrainers(goal, location);
        return ResponseEntity.ok(trainers);
    }

    // GET /api/trainers/{id} - Get a specific trainer by ID
    @GetMapping("/{id}")
    public ResponseEntity<TrainerResponse> getTrainerById(@PathVariable Long id) {
        TrainerResponse trainer = trainerService.getTrainerById(id);
        if (trainer == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(trainer);
    }

    // GET /api/trainers/enrolled-users - Get all users enrolled with the authenticated trainer
    @GetMapping("/enrolled-users")
    public ResponseEntity<List<EnrolledUserResponse>> getEnrolledUsers(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(401).build();
        }

        String trainerEmail = authentication.getName();
        List<EnrolledUserResponse> enrolledUsers = trainerService.getEnrolledUsers(trainerEmail);
        return ResponseEntity.ok(enrolledUsers);
    }

    // Debug endpoint to check all users (temporary for testing)
    @GetMapping("/debug/all-users")
    public ResponseEntity<String> getAllUsersDebug() {
        return ResponseEntity.ok("Debug endpoint - check server logs for user data");
    }

    // Plan Management Endpoints

    @PostMapping("/assign-meal-plan/{userId}")
    public ResponseEntity<?> assignMealPlan(
            @PathVariable Long userId,
            @RequestBody MealPlanRequest request,
            Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(401).body("Authentication required");
        }

        try {
            String trainerEmail = authentication.getName();
            MealPlanResponse response = trainerService.assignMealPlan(userId, request, trainerEmail);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @PostMapping("/assign-workout-plan/{userId}")
    public ResponseEntity<?> assignWorkoutPlan(
            @PathVariable Long userId,
            @RequestBody WorkoutPlanRequest request,
            Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(401).body("Authentication required");
        }

        try {
            String trainerEmail = authentication.getName();
            WorkoutPlanResponse response = trainerService.assignWorkoutPlan(userId, request, trainerEmail);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @PutMapping("/meal-plan/{planId}")
    public ResponseEntity<?> updateMealPlan(
            @PathVariable Long planId,
            @RequestBody MealPlanRequest request,
            Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(401).body("Authentication required");
        }

        try {
            String trainerEmail = authentication.getName();
            MealPlanResponse response = trainerService.updateMealPlan(planId, request, trainerEmail);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @PutMapping("/workout-plan/{planId}")
    public ResponseEntity<?> updateWorkoutPlan(
            @PathVariable Long planId,
            @RequestBody WorkoutPlanRequest request,
            Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(401).body("Authentication required");
        }

        try {
            String trainerEmail = authentication.getName();
            WorkoutPlanResponse response = trainerService.updateWorkoutPlan(planId, request, trainerEmail);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @DeleteMapping("/meal-plan/{planId}")
    public ResponseEntity<Void> deleteMealPlan(
            @PathVariable Long planId,
            Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(401).build();
        }

        try {
            String trainerEmail = authentication.getName();
            trainerService.deleteMealPlan(planId, trainerEmail);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/workout-plan/{planId}")
    public ResponseEntity<Void> deleteWorkoutPlan(
            @PathVariable Long planId,
            Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(401).build();
        }

        try {
            String trainerEmail = authentication.getName();
            trainerService.deleteWorkoutPlan(planId, trainerEmail);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/meal-plan/{planId}")
    public ResponseEntity<MealPlanResponse> getMealPlan(
            @PathVariable Long planId,
            Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(401).build();
        }

        try {
            String trainerEmail = authentication.getName();
            MealPlanResponse response = trainerService.getMealPlan(planId, trainerEmail);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/workout-plan/{planId}")
    public ResponseEntity<WorkoutPlanResponse> getWorkoutPlan(
            @PathVariable Long planId,
            Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(401).build();
        }

        try {
            String trainerEmail = authentication.getName();
            WorkoutPlanResponse response = trainerService.getWorkoutPlan(planId, trainerEmail);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }
}
