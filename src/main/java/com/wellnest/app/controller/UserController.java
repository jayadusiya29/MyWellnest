package com.wellnest.app.controller;

import com.wellnest.app.dto.*;
import com.wellnest.app.model.Trainer;
import com.wellnest.app.model.User;
import com.wellnest.app.service.TrainerService;
import com.wellnest.app.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    private final UserService userService;
    private final TrainerService trainerService;

    public UserController(UserService userService, TrainerService trainerService) {
        this.userService = userService;
        this.trainerService = trainerService;
    }

    // GET /api/users/me (optional, for future)
    @GetMapping("/me")
    public ResponseEntity<UserProfileResponse> getMe(Authentication auth) {
        String email = auth.getName();
        User user = userService.findByEmail(email).orElseThrow();

        UserProfileResponse dto = new UserProfileResponse(
                user.getName(),
                user.getEmail(),
                user.getRole(),
                user.getAge(),
                user.getHeightCm(),
                user.getWeightKg(),
                user.getGender(),
                user.getFitnessGoal(),
                user.getPhone());
        return ResponseEntity.ok(dto);
    }

    // PUT /api/users/me/profile (used by Setup Profile page)
    @PutMapping("/me/profile")
    public ResponseEntity<UserProfileResponse> updateProfile(
            @RequestBody ProfileUpdateRequest req,
            Authentication auth) {
        String email = auth.getName();
        User user = userService.findByEmail(email).orElseThrow();

        user.setAge(req.getAge());
        user.setHeightCm(req.getHeightCm());
        user.setWeightKg(req.getWeightKg());
        user.setGender(req.getGender());
        user.setFitnessGoal(req.getFitnessGoal());
        user.setPhone(req.getPhone());

        userService.save(user);

        UserProfileResponse dto = new UserProfileResponse(
                user.getName(),
                user.getEmail(),
                user.getRole(),
                user.getAge(),
                user.getHeightCm(),
                user.getWeightKg(),
                user.getGender(),
                user.getFitnessGoal(),
                user.getPhone());
        return ResponseEntity.ok(dto);
    }

    @PutMapping("/me/target-weight")
    public ResponseEntity<Void> updateTargetWeight(
            @RequestBody UpdateTargetWeightRequest req,
            Authentication auth
    ) {
        String email = auth.getName();
        userService.updateTargetWeight(email, req.getTargetWeightKg());
        return ResponseEntity.ok().build();
    }

    // POST /api/users/me/select-trainer/{trainerId}
    @PostMapping("/me/select-trainer/{trainerId}")
    public ResponseEntity<String> selectTrainer(
            @PathVariable Long trainerId,
            Authentication auth) {
        String email = auth.getName();
        User user = userService.findByEmail(email).orElseThrow();
        
        // Find the trainer
        Trainer trainer = trainerService.findById(trainerId);
        if (trainer == null) {
            return ResponseEntity.badRequest().body("Trainer not found");
        }
        
        // Set the selected trainer
        user.setSelectedTrainer(trainer);
        userService.save(user);
        
        return ResponseEntity.ok("Trainer selected successfully");
    }

    // GET /api/users/me/selected-trainer
    @GetMapping("/me/selected-trainer")
    public ResponseEntity<TrainerResponse> getSelectedTrainer(Authentication auth) {
        String email = auth.getName();
        User user = userService.findByEmail(email).orElseThrow();
        
        if (user.getSelectedTrainer() == null) {
            return ResponseEntity.ok(null);
        }
        
        TrainerResponse trainerResponse = trainerService.toTrainerResponse(user.getSelectedTrainer());
        return ResponseEntity.ok(trainerResponse);
    }

    // DELETE /api/users/me/selected-trainer
    @DeleteMapping("/me/selected-trainer")
    public ResponseEntity<String> unselectTrainer(Authentication auth) {
        String email = auth.getName();
        User user = userService.findByEmail(email).orElseThrow();
        
        user.setSelectedTrainer(null);
        userService.save(user);
        
        return ResponseEntity.ok("Trainer unselected successfully");
    }

    // GET /api/users/my-plans - Get user's assigned meal and workout plans
    @GetMapping("/my-plans")
    public ResponseEntity<UserPlansResponse> getMyPlans(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(401).build();
        }

        try {
            String userEmail = authentication.getName();
            UserPlansResponse response = userService.getUserPlans(userEmail);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }
}
