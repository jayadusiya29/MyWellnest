package com.wellnest.app.service;

import com.wellnest.app.dto.*;
import com.wellnest.app.model.*;
import com.wellnest.app.repository.*;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class TrainerService {

    private final TrainerRepository trainerRepository;
    private final UserRepository userRepository;
    private final MealPlanRepository mealPlanRepository;
    private final WorkoutPlanRepository workoutPlanRepository;
    private final ObjectMapper objectMapper;

    public TrainerService(TrainerRepository trainerRepository, UserRepository userRepository,
                         MealPlanRepository mealPlanRepository, WorkoutPlanRepository workoutPlanRepository,
                         ObjectMapper objectMapper) {
        this.trainerRepository = trainerRepository;
        this.userRepository = userRepository;
        this.mealPlanRepository = mealPlanRepository;
        this.workoutPlanRepository = workoutPlanRepository;
        this.objectMapper = objectMapper;
    }

    // Initialize default trainers if database is empty
    @PostConstruct
    @Transactional
    public void initializeDefaultTrainers() {
        if (trainerRepository.count() == 0) {
            List<Trainer> defaultTrainers = Arrays.asList(
                    new Trainer(
                            "Alex Johnson",
                            Arrays.asList("Muscle Gain", "Strength Training"),
                            8,
                            4.9,
                            "New York",
                            Arrays.asList("Mon", "Wed", "Fri"),
                            "Certified strength coach helping you build muscle and confidence.",
                            "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1887&auto=format&fit=crop",
                            "alex.j@wellnest_trainers.com",
                            "+1 (555) 012-3456"),
                    new Trainer(
                            "Sarah Lee",
                            Arrays.asList("Yoga", "Flexibility", "Mental Wellness"),
                            5,
                            4.8,
                            "Online",
                            Arrays.asList("Tue", "Thu", "Sat"),
                            "Yoga instructor focused on holistic health and mindfulness.",
                            "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop",
                            "sarah.yoga@wellnest_trainers.com",
                            "+1 (555) 012-7890"),
                    new Trainer(
                            "Mike Chen",
                            Arrays.asList("Weight Loss", "HIIT", "Cardio"),
                            6,
                            4.7,
                            "San Francisco",
                            Arrays.asList("Mon", "Tue", "Thu", "Fri"),
                            "High energy trainer specialized in fat loss and metabolic conditioning.",
                            "https://images.unsplash.com/photo-1627931105822-6b99d5543c3a?u=4r&q=80&w=2000&auto=format&fit=crop",
                            "mike.chen@wellnest_trainers.com",
                            "+1 (555) 012-4567"),
                    new Trainer(
                            "Jessica Davis",
                            Arrays.asList("Rehabilitation", "Mobility", "Senior Fitness"),
                            12,
                            5.0,
                            "Chicago",
                            Arrays.asList("Wed", "Fri"),
                            "Helping you recover from injuries and move pain-free.",
                            "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop",
                            "jessica.rehab@wellnest_trainers.com",
                            "+1 (555) 012-8901"),
                    new Trainer(
                            "David Kim",
                            Arrays.asList("CrossFit", "Endurance", "Muscle Gain"),
                            4,
                            4.6,
                            "Online",
                            Arrays.asList("Sat", "Sun"),
                            "Pushing your limits with functional fitness and endurance training.",
                            "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1887&auto=format&fit=crop",
                            "david.fit@wellnest_trainers.com",
                            "+1 (555) 012-2345"));

            trainerRepository.saveAll(defaultTrainers);
        }
        
        // Initialize trainer profile for trainer@example.com if it doesn't exist
        initializeTrainerAccounts();
    }
    
    @Transactional
    public void initializeTrainerAccounts() {
        // Create trainer profile for trainer@example.com if it doesn't exist
        Optional<User> trainerUser = userRepository.findByEmail("trainer@example.com");
        if (trainerUser.isPresent()) {
            Optional<Trainer> existingTrainer = trainerRepository.findByUser(trainerUser.get());
            if (existingTrainer.isEmpty()) {
                Trainer trainer = new Trainer();
                trainer.setName("Test Trainer");
                trainer.setEmail("trainer@example.com");
                trainer.setPhone("+1 (555) 123-4567");
                trainer.setSpecialties(Arrays.asList("General Fitness", "Weight Management", "Nutrition"));
                trainer.setExperience(5);
                trainer.setRating(4.5);
                trainer.setLocation("Online");
                trainer.setAvailability(Arrays.asList("Mon", "Wed", "Fri", "Sat"));
                trainer.setBio("Experienced trainer specializing in personalized fitness and nutrition plans for all fitness levels.");
                trainer.setImage("https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop");
                trainer.setUser(trainerUser.get());
                
                trainerRepository.save(trainer);
                System.out.println("✅ Created trainer profile for trainer@example.com");
            } else {
                System.out.println("✅ Trainer profile already exists for trainer@example.com");
            }
        } else {
            System.out.println("⚠️ User account trainer@example.com not found - trainer profile not created");
        }
    }

    public List<TrainerResponse> getAllTrainers() {
        return trainerRepository.findAllByOrderByRatingDesc()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public List<TrainerResponse> matchTrainers(String goal, String location) {
        List<Trainer> allTrainers = trainerRepository.findAll();

        return allTrainers.stream()
                .filter(trainer -> matchesGoal(trainer, goal))
                .filter(trainer -> matchesLocation(trainer, location))
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    private boolean matchesGoal(Trainer trainer, String goal) {
        if (goal == null || goal.equalsIgnoreCase("All")) {
            return true;
        }

        // Check if any specialty matches the goal
        boolean directMatch = trainer.getSpecialties().stream()
                .anyMatch(s -> s.toLowerCase().contains(goal.toLowerCase()));

        // Fallback logic: if goal is 'Weight Loss' and trainer has 'HIIT' or 'Cardio',
        // that's a match too
        if (!directMatch && goal.equalsIgnoreCase("Weight Loss")) {
            directMatch = trainer.getSpecialties().stream()
                    .anyMatch(s -> s.equalsIgnoreCase("HIIT") || s.equalsIgnoreCase("Cardio"));
        }

        return directMatch;
    }

    private boolean matchesLocation(Trainer trainer, String location) {
        if (location == null || location.equalsIgnoreCase("Any")) {
            return true;
        }

        if (location.equalsIgnoreCase("Online")) {
            return trainer.getLocation().equalsIgnoreCase("Online");
        }

        // If specific city, match city OR Online trainers are also available
        return trainer.getLocation().equalsIgnoreCase(location) ||
                trainer.getLocation().equalsIgnoreCase("Online");
    }

    public TrainerResponse getTrainerById(Long id) {
        return trainerRepository.findById(id)
                .map(this::toResponse)
                .orElse(null);
    }

    // Create a new trainer from registration data
    public Trainer createTrainer(String name, String email, String phone, 
                                List<String> specialties, Integer experience, 
                                String location, List<String> availability, 
                                String bio, com.wellnest.app.model.User user) {
        Trainer trainer = new Trainer();
        trainer.setName(name);
        trainer.setEmail(email);
        trainer.setPhone(phone);
        trainer.setSpecialties(specialties != null ? specialties : Arrays.asList("General Fitness"));
        trainer.setExperience(experience != null ? experience : 0);
        trainer.setRating(4.0); // Default rating for new trainers
        trainer.setLocation(location != null ? location : "Online");
        trainer.setAvailability(availability != null ? availability : Arrays.asList("Mon", "Wed", "Fri"));
        trainer.setBio(bio != null ? bio : "Passionate fitness trainer ready to help you achieve your goals.");
        trainer.setImage("https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop"); // Default trainer image
        trainer.setUser(user); // Link to the user account
        
        return trainerRepository.save(trainer);
    }

    // Find trainer by ID
    public Trainer findById(Long id) {
        return trainerRepository.findById(id).orElse(null);
    }

    // Convert Trainer to TrainerResponse (public method for controller use)
    public TrainerResponse toTrainerResponse(Trainer trainer) {
        return toResponse(trainer);
    }

    // Get all users enrolled with a specific trainer
    public List<EnrolledUserResponse> getEnrolledUsers(String trainerEmail) {
        // First, find the trainer record by the user's email
        // Since trainers login with their user account email, we need to find the trainer
        // that is linked to the user account with this email
        
        // Try multiple approaches to find enrolled users
        List<User> enrolledUsers = new ArrayList<>();
        
        // Approach 1: Find by trainer's user email (if trainer has linked user account)
        List<User> usersByUserEmail = userRepository.findBySelectedTrainer_User_EmailOrderByCreatedAtDesc(trainerEmail);
        enrolledUsers.addAll(usersByUserEmail);
        
        // Approach 2: Find by trainer's own email field (if trainer email matches)
        List<User> usersByTrainerEmail = userRepository.findBySelectedTrainer_EmailOrderByCreatedAtDesc(trainerEmail);
        enrolledUsers.addAll(usersByTrainerEmail);
        
        // Remove duplicates if any
        enrolledUsers = enrolledUsers.stream()
                .distinct()
                .collect(Collectors.toList());
        
        return enrolledUsers.stream()
                .map(this::toEnrolledUserResponse)
                .collect(Collectors.toList());
    }

    private EnrolledUserResponse toEnrolledUserResponse(User user) {
        // Use explicit repository queries to avoid lazy loading issues
        Optional<MealPlan> mealPlan = mealPlanRepository.findByUserId(user.getId());
        Optional<WorkoutPlan> workoutPlan = workoutPlanRepository.findByUserId(user.getId());
        
        boolean hasMealPlan = mealPlan.isPresent();
        boolean hasWorkoutPlan = workoutPlan.isPresent();
        Long mealPlanId = hasMealPlan ? mealPlan.get().getId() : null;
        Long workoutPlanId = hasWorkoutPlan ? workoutPlan.get().getId() : null;
        
        return new EnrolledUserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getFitnessGoal(),
                user.getAge(),
                user.getGender(),
                user.getHeightCm(),
                user.getWeightKg(),
                user.getTargetWeightKg(),
                user.getCreatedAt(), // Using createdAt as enrollment date
                hasMealPlan,
                hasWorkoutPlan,
                mealPlanId,
                workoutPlanId
        );
    }

    private TrainerResponse toResponse(Trainer trainer) {
        return new TrainerResponse(
                trainer.getId(),
                trainer.getName(),
                trainer.getSpecialties(),
                trainer.getExperience(),
                trainer.getRating(),
                trainer.getLocation(),
                trainer.getAvailability(),
                trainer.getBio(),
                trainer.getImage(),
                trainer.getEmail(),
                trainer.getPhone());
    }

    // Plan Management Methods

    public MealPlanResponse assignMealPlan(Long userId, MealPlanRequest request, String trainerEmail) {
        // Find trainer by email
        Trainer trainer = findTrainerByEmail(trainerEmail);
        if (trainer == null) {
            throw new RuntimeException("Trainer not found");
        }

        // Find user and verify they are enrolled with this trainer
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        if (user.getSelectedTrainer() == null || !user.getSelectedTrainer().getId().equals(trainer.getId())) {
            throw new RuntimeException("User is not enrolled with this trainer");
        }

        // Check if user already has a meal plan
        Optional<MealPlan> existingPlan = mealPlanRepository.findByUserId(userId);
        if (existingPlan.isPresent()) {
            throw new RuntimeException("User already has a meal plan assigned");
        }

        // Create new meal plan
        String mealsDataJson = null;
        try {
            if (request.getMeals() != null && !request.getMeals().isEmpty()) {
                mealsDataJson = objectMapper.writeValueAsString(request.getMeals());
            }
        } catch (Exception e) {
            throw new RuntimeException("Failed to serialize meals data", e);
        }

        MealPlan mealPlan = new MealPlan(
                request.getName(),
                request.getDescription(),
                request.getDurationDays(),
                request.getInstructions(),
                mealsDataJson,
                user,
                trainer
        );

        MealPlan savedPlan = mealPlanRepository.save(mealPlan);
        return toMealPlanResponse(savedPlan);
    }

    public WorkoutPlanResponse assignWorkoutPlan(Long userId, WorkoutPlanRequest request, String trainerEmail) {
        // Find trainer by email
        Trainer trainer = findTrainerByEmail(trainerEmail);
        if (trainer == null) {
            throw new RuntimeException("Trainer not found");
        }

        // Find user and verify they are enrolled with this trainer
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        if (user.getSelectedTrainer() == null || !user.getSelectedTrainer().getId().equals(trainer.getId())) {
            throw new RuntimeException("User is not enrolled with this trainer");
        }

        // Check if user already has a workout plan
        Optional<WorkoutPlan> existingPlan = workoutPlanRepository.findByUserId(userId);
        if (existingPlan.isPresent()) {
            throw new RuntimeException("User already has a workout plan assigned");
        }

        // Create new workout plan
        String exercisesDataJson = null;
        try {
            if (request.getExercises() != null && !request.getExercises().isEmpty()) {
                exercisesDataJson = objectMapper.writeValueAsString(request.getExercises());
            }
        } catch (Exception e) {
            throw new RuntimeException("Failed to serialize exercises data", e);
        }

        WorkoutPlan workoutPlan = new WorkoutPlan(
                request.getName(),
                request.getDescription(),
                request.getDurationDays(),
                request.getInstructions(),
                exercisesDataJson,
                user,
                trainer
        );

        WorkoutPlan savedPlan = workoutPlanRepository.save(workoutPlan);
        return toWorkoutPlanResponse(savedPlan);
    }

    public MealPlanResponse updateMealPlan(Long planId, MealPlanRequest request, String trainerEmail) {
        // Find trainer by email
        Trainer trainer = findTrainerByEmail(trainerEmail);
        if (trainer == null) {
            throw new RuntimeException("Trainer not found for email: " + trainerEmail);
        }

        // Find meal plan and verify ownership
        MealPlan mealPlan = mealPlanRepository.findByIdAndTrainerId(planId, trainer.getId())
                .orElseThrow(() -> new RuntimeException("Meal plan not found or not owned by trainer. Plan ID: " + planId + ", Trainer ID: " + trainer.getId()));

        // Update meal plan
        mealPlan.setName(request.getName());
        mealPlan.setDescription(request.getDescription());
        mealPlan.setDurationDays(request.getDurationDays());
        mealPlan.setInstructions(request.getInstructions());
        
        // Update meals data
        try {
            if (request.getMeals() != null && !request.getMeals().isEmpty()) {
                mealPlan.setMealsData(objectMapper.writeValueAsString(request.getMeals()));
            } else {
                mealPlan.setMealsData(null);
            }
        } catch (Exception e) {
            throw new RuntimeException("Failed to serialize meals data", e);
        }

        MealPlan savedPlan = mealPlanRepository.save(mealPlan);
        return toMealPlanResponse(savedPlan);
    }

    public WorkoutPlanResponse updateWorkoutPlan(Long planId, WorkoutPlanRequest request, String trainerEmail) {
        // Find trainer by email
        Trainer trainer = findTrainerByEmail(trainerEmail);
        if (trainer == null) {
            throw new RuntimeException("Trainer not found for email: " + trainerEmail);
        }

        // Find workout plan and verify ownership
        WorkoutPlan workoutPlan = workoutPlanRepository.findByIdAndTrainerId(planId, trainer.getId())
                .orElseThrow(() -> new RuntimeException("Workout plan not found or not owned by trainer. Plan ID: " + planId + ", Trainer ID: " + trainer.getId()));

        // Update workout plan
        workoutPlan.setName(request.getName());
        workoutPlan.setDescription(request.getDescription());
        workoutPlan.setDurationDays(request.getDurationDays());
        workoutPlan.setInstructions(request.getInstructions());
        
        // Update exercises data
        try {
            if (request.getExercises() != null && !request.getExercises().isEmpty()) {
                workoutPlan.setExercisesData(objectMapper.writeValueAsString(request.getExercises()));
            } else {
                workoutPlan.setExercisesData(null);
            }
        } catch (Exception e) {
            throw new RuntimeException("Failed to serialize exercises data", e);
        }

        WorkoutPlan savedPlan = workoutPlanRepository.save(workoutPlan);
        return toWorkoutPlanResponse(savedPlan);
    }

    public void deleteMealPlan(Long planId, String trainerEmail) {
        // Find trainer by email
        Trainer trainer = findTrainerByEmail(trainerEmail);
        if (trainer == null) {
            throw new RuntimeException("Trainer not found");
        }

        // Find meal plan and verify ownership
        MealPlan mealPlan = mealPlanRepository.findByIdAndTrainerId(planId, trainer.getId())
                .orElseThrow(() -> new RuntimeException("Meal plan not found or not owned by trainer"));

        mealPlanRepository.delete(mealPlan);
    }

    public void deleteWorkoutPlan(Long planId, String trainerEmail) {
        // Find trainer by email
        Trainer trainer = findTrainerByEmail(trainerEmail);
        if (trainer == null) {
            throw new RuntimeException("Trainer not found");
        }

        // Find workout plan and verify ownership
        WorkoutPlan workoutPlan = workoutPlanRepository.findByIdAndTrainerId(planId, trainer.getId())
                .orElseThrow(() -> new RuntimeException("Workout plan not found or not owned by trainer"));

        workoutPlanRepository.delete(workoutPlan);
    }

    public MealPlanResponse getMealPlan(Long planId, String trainerEmail) {
        // Find trainer by email
        Trainer trainer = findTrainerByEmail(trainerEmail);
        if (trainer == null) {
            throw new RuntimeException("Trainer not found");
        }

        // Find meal plan and verify ownership
        MealPlan mealPlan = mealPlanRepository.findByIdAndTrainerId(planId, trainer.getId())
                .orElseThrow(() -> new RuntimeException("Meal plan not found or not owned by trainer"));

        return toMealPlanResponse(mealPlan);
    }

    public WorkoutPlanResponse getWorkoutPlan(Long planId, String trainerEmail) {
        // Find trainer by email
        Trainer trainer = findTrainerByEmail(trainerEmail);
        if (trainer == null) {
            throw new RuntimeException("Trainer not found");
        }

        // Find workout plan and verify ownership
        WorkoutPlan workoutPlan = workoutPlanRepository.findByIdAndTrainerId(planId, trainer.getId())
                .orElseThrow(() -> new RuntimeException("Workout plan not found or not owned by trainer"));

        return toWorkoutPlanResponse(workoutPlan);
    }

    // Helper methods

    private Trainer findTrainerByEmail(String email) {
        // Try to find trainer by user email first
        Optional<User> user = userRepository.findByEmail(email);
        if (user.isPresent()) {
            return trainerRepository.findByUser(user.get()).orElse(null);
        }
        
        // Fallback: find trainer by trainer email
        return trainerRepository.findByEmail(email).orElse(null);
    }

    private MealPlanResponse toMealPlanResponse(MealPlan mealPlan) {
        List<MealPlanRequest.MealItem> meals = null;
        try {
            if (mealPlan.getMealsData() != null && !mealPlan.getMealsData().isEmpty()) {
                meals = objectMapper.readValue(mealPlan.getMealsData(), 
                    objectMapper.getTypeFactory().constructCollectionType(List.class, MealPlanRequest.MealItem.class));
            }
        } catch (Exception e) {
            // Log error but don't fail the response
            System.err.println("Failed to deserialize meals data: " + e.getMessage());
        }
        
        return new MealPlanResponse(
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
    }

    private WorkoutPlanResponse toWorkoutPlanResponse(WorkoutPlan workoutPlan) {
        List<WorkoutPlanRequest.ExerciseItem> exercises = null;
        try {
            if (workoutPlan.getExercisesData() != null && !workoutPlan.getExercisesData().isEmpty()) {
                exercises = objectMapper.readValue(workoutPlan.getExercisesData(), 
                    objectMapper.getTypeFactory().constructCollectionType(List.class, WorkoutPlanRequest.ExerciseItem.class));
            }
        } catch (Exception e) {
            // Log error but don't fail the response
            System.err.println("Failed to deserialize exercises data: " + e.getMessage());
        }
        
        return new WorkoutPlanResponse(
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
    }
}
