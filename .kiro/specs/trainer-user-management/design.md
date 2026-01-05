# Design Document: Trainer User Management and Plan Assignment

## Overview

This feature adds the ability for trainers to view all users who have enrolled with them through their dashboard, and assign personalized meal and workout plans to those users. The assigned plans are prominently displayed in the user dashboard to guide their fitness journey. The implementation involves creating new backend API endpoints for plan management and updating both trainer and user dashboards to handle plan assignment and display.

## Architecture

The solution follows the existing MVC pattern with additional plan management components:

- **Controller Layer**: Enhanced TrainerController with plan assignment endpoints, new UserController endpoints for plan retrieval
- **Service Layer**: Enhanced TrainerService with plan management methods, new PlanService for business logic
- **Repository Layer**: New repositories for MealPlan and WorkoutPlan entities, utilize existing UserRepository
- **Model Layer**: New MealPlan and WorkoutPlan entities with relationships to User and Trainer
- **Frontend**: Enhanced TrainerDashboard with plan assignment UI, enhanced UserDashboard with plan display

## Components and Interfaces

### Backend Components

#### TrainerController Enhancement
```java
@GetMapping("/enrolled-users")
public ResponseEntity<List<EnrolledUserResponse>> getEnrolledUsers(Authentication auth)

@PostMapping("/assign-meal-plan/{userId}")
public ResponseEntity<MealPlanResponse> assignMealPlan(@PathVariable Long userId, @RequestBody MealPlanRequest request, Authentication auth)

@PostMapping("/assign-workout-plan/{userId}")
public ResponseEntity<WorkoutPlanResponse> assignWorkoutPlan(@PathVariable Long userId, @RequestBody WorkoutPlanRequest request, Authentication auth)

@PutMapping("/meal-plan/{planId}")
public ResponseEntity<MealPlanResponse> updateMealPlan(@PathVariable Long planId, @RequestBody MealPlanRequest request, Authentication auth)

@PutMapping("/workout-plan/{planId}")
public ResponseEntity<WorkoutPlanResponse> updateWorkoutPlan(@PathVariable Long planId, @RequestBody WorkoutPlanRequest request, Authentication auth)

@DeleteMapping("/meal-plan/{planId}")
public ResponseEntity<Void> deleteMealPlan(@PathVariable Long planId, Authentication auth)

@DeleteMapping("/workout-plan/{planId}")
public ResponseEntity<Void> deleteWorkoutPlan(@PathVariable Long planId, Authentication auth)
```

#### UserController Enhancement
```java
@GetMapping("/my-plans")
public ResponseEntity<UserPlansResponse> getMyPlans(Authentication auth)
```

#### New DTOs
```java
public class MealPlanRequest {
    private String name;
    private String description;
    private Integer durationDays;
    private String instructions;
}

public class WorkoutPlanRequest {
    private String name;
    private String description;
    private Integer durationDays;
    private String instructions;
}

public class MealPlanResponse {
    private Long id;
    private String name;
    private String description;
    private Integer durationDays;
    private String instructions;
    private String trainerName;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

public class WorkoutPlanResponse {
    private Long id;
    private String name;
    private String description;
    private Integer durationDays;
    private String instructions;
    private String trainerName;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

public class UserPlansResponse {
    private MealPlanResponse mealPlan;
    private WorkoutPlanResponse workoutPlan;
    private String trainerName;
}
```

#### Existing DTO: EnrolledUserResponse
```java
public class EnrolledUserResponse {
    private Long id;
    private String name;
    private String email;
    private String fitnessGoal;
    private Integer age;
    private String gender;
    private Double currentWeight;
    private Double targetWeight;
    private LocalDateTime enrollmentDate;
    private boolean hasMealPlan;
    private boolean hasWorkoutPlan;
}
```

#### Service Layer Enhancements
```java
// TrainerService
public List<EnrolledUserResponse> getEnrolledUsers(String trainerEmail)
public MealPlanResponse assignMealPlan(Long userId, MealPlanRequest request, String trainerEmail)
public WorkoutPlanResponse assignWorkoutPlan(Long userId, WorkoutPlanRequest request, String trainerEmail)
public MealPlanResponse updateMealPlan(Long planId, MealPlanRequest request, String trainerEmail)
public WorkoutPlanResponse updateWorkoutPlan(Long planId, WorkoutPlanRequest request, String trainerEmail)
public void deleteMealPlan(Long planId, String trainerEmail)
public void deleteWorkoutPlan(Long planId, String trainerEmail)

// UserService
public UserPlansResponse getUserPlans(String userEmail)
```

#### Repository Layer
```java
public interface MealPlanRepository extends JpaRepository<MealPlan, Long> {
    Optional<MealPlan> findByUserIdAndTrainerId(Long userId, Long trainerId);
    Optional<MealPlan> findByIdAndTrainerId(Long planId, Long trainerId);
}

public interface WorkoutPlanRepository extends JpaRepository<WorkoutPlan, Long> {
    Optional<WorkoutPlan> findByUserIdAndTrainerId(Long userId, Long trainerId);
    Optional<WorkoutPlan> findByIdAndTrainerId(Long planId, Long trainerId);
}

// Enhanced UserRepository
List<User> findBySelectedTrainer_User_Email(String trainerEmail)
```

### Frontend Components

#### TrainerDashboard Enhancement
- Enhanced "My Clients" section with plan assignment buttons
- Modal dialogs for creating/editing meal and workout plans
- Plan status indicators showing which users have assigned plans
- Form validation and error handling

#### UserDashboard Enhancement
- New "My Plans" section prominently displayed at the top
- Highlighted cards for assigned meal and workout plans
- Plan details with expandable instructions
- Empty state when no plans are assigned

#### API Integration
```javascript
// Enhanced trainerApi.js
export const fetchEnrolledUsers = async () => {
  const response = await apiClient.get('/api/trainers/enrolled-users');
  return response.data;
};

export const assignMealPlan = async (userId, planData) => {
  const response = await apiClient.post(`/api/trainers/assign-meal-plan/${userId}`, planData);
  return response.data;
};

export const assignWorkoutPlan = async (userId, planData) => {
  const response = await apiClient.post(`/api/trainers/assign-workout-plan/${userId}`, planData);
  return response.data;
};

export const updateMealPlan = async (planId, planData) => {
  const response = await apiClient.put(`/api/trainers/meal-plan/${planId}`, planData);
  return response.data;
};

export const updateWorkoutPlan = async (planId, planData) => {
  const response = await apiClient.put(`/api/trainers/workout-plan/${planId}`, planData);
  return response.data;
};

export const deleteMealPlan = async (planId) => {
  await apiClient.delete(`/api/trainers/meal-plan/${planId}`);
};

export const deleteWorkoutPlan = async (planId) => {
  await apiClient.delete(`/api/trainers/workout-plan/${planId}`);
};

// Enhanced userApi.js
export const fetchUserPlans = async () => {
  const response = await apiClient.get('/api/users/my-plans');
  return response.data;
};
```

## Data Models

### New Entity Models

#### MealPlan Entity
```java
@Entity
@Table(name = "meal_plans")
public class MealPlan {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    private Integer durationDays;
    
    @Column(columnDefinition = "TEXT")
    private String instructions;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "trainer_id", nullable = false)
    private Trainer trainer;
    
    @CreationTimestamp
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
```

#### WorkoutPlan Entity
```java
@Entity
@Table(name = "workout_plans")
public class WorkoutPlan {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    private Integer durationDays;
    
    @Column(columnDefinition = "TEXT")
    private String instructions;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "trainer_id", nullable = false)
    private Trainer trainer;
    
    @CreationTimestamp
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
```

### Enhanced Existing Models

#### User Entity Enhancement
```java
// Add relationships to plans
@OneToOne(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
private MealPlan mealPlan;

@OneToOne(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
private WorkoutPlan workoutPlan;
```

#### Trainer Entity Enhancement
```java
// Add relationships to plans
@OneToMany(mappedBy = "trainer", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
private List<MealPlan> mealPlans = new ArrayList<>();

@OneToMany(mappedBy = "trainer", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
private List<WorkoutPlan> workoutPlans = new ArrayList<>();
```

### Existing Models (No Changes Required)
- **User**: Already has `selectedTrainer` relationship, enhanced with plan relationships
- **Trainer**: Already linked to User via `user` field, enhanced with plan relationships

### Response Models
- **EnrolledUserResponse**: Enhanced with plan status indicators
- **MealPlanResponse**: Contains meal plan information for display
- **WorkoutPlanResponse**: Contains workout plan information for display
- **UserPlansResponse**: Contains both plans for user dashboard

## Error Handling

### Backend Error Scenarios
1. **Unauthorized Access**: Return 401 if trainer/user not authenticated
2. **Trainer Not Found**: Return 404 if trainer profile doesn't exist
3. **User Not Found**: Return 404 if user doesn't exist or not enrolled with trainer
4. **Plan Not Found**: Return 404 if plan doesn't exist or doesn't belong to trainer
5. **Invalid Plan Data**: Return 400 for validation errors (missing name, invalid duration)
6. **Database Errors**: Return 500 with generic error message
7. **Plan Already Exists**: Return 409 if trying to assign plan when one already exists
8. **No Enrolled Users**: Return empty list (not an error)
9. **No Assigned Plans**: Return null plans in response (not an error)

### Frontend Error Handling
1. **Network Errors**: Display "Unable to load data" message with retry option
2. **Authentication Errors**: Redirect to login
3. **Validation Errors**: Display field-specific error messages in forms
4. **Plan Assignment Errors**: Show error toast with specific message
5. **Loading States**: Show skeleton/spinner while fetching data
6. **Empty States**: Show encouraging messages when no data exists
7. **Form Submission Errors**: Prevent duplicate submissions and show loading states

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Core Properties

**Property 1: Trainer-user filtering**
*For any* trainer and any collection of users, the system should return only users who have explicitly selected that trainer as their selectedTrainer
**Validates: Requirements 1.1, 3.2, 4.1**

**Property 2: Response field completeness**
*For any* enrolled user returned by the system, the response should include user ID, name, email, fitness goal, demographics, and enrollment date
**Validates: Requirements 1.2, 2.1, 3.3**

**Property 3: Authentication requirement**
*For any* request to retrieve user data or manage plans, the system should require valid trainer authentication
**Validates: Requirements 3.1, 4.4**

**Property 4: Plan creation field acceptance**
*For any* meal or workout plan creation request, the system should accept and store plan name, description, duration, and detailed instructions
**Validates: Requirements 5.2, 6.2**

**Property 5: Plan-user-trainer association**
*For any* assigned plan, the system should correctly associate the plan with the specific user and trainer who created it
**Validates: Requirements 5.3, 6.3**

**Property 6: Conditional field display**
*For any* user with optional data (weight, age, gender), if the data exists, it should be included in the response
**Validates: Requirements 2.2, 2.3**

**Property 7: Enrollment date inclusion**
*For any* enrolled user, the response should always include the enrollment date (when they selected the trainer)
**Validates: Requirements 2.4**

**Property 8: Real-time plan updates**
*For any* plan update made by a trainer, the changes should immediately be reflected in the user dashboard without requiring a page refresh
**Validates: Requirements 5.5, 6.5, 7.5**

**Property 9: Plan field display completeness**
*For any* assigned plan displayed to a user, the display should include plan name, description, duration, and detailed instructions
**Validates: Requirements 7.2, 7.3**

**Property 10: Plan creation authorization**
*For any* plan creation request, the system should validate that the trainer is authenticated and the target user is enrolled with that trainer
**Validates: Requirements 8.1, 8.2**

**Property 11: Plan retrieval filtering**
*For any* user requesting their plans, the system should return only plans assigned by their currently selected trainer
**Validates: Requirements 8.3**

**Property 12: Plan ownership verification**
*For any* plan update or deletion request, the system should verify that the requesting trainer owns the plan being modified
**Validates: Requirements 8.4, 8.5**

**Property 13: Sorting consistency**
*For any* list of enrolled users, they should be sorted by enrollment date with most recent first
**Validates: Requirements 2.5**

**Property 14: Privacy protection**
*For any* user data response, sensitive fields (password, resetToken, resetTokenExpiry) should never be included
**Validates: Requirements 4.2**

**Property 15: Real-time trainer changes**
*For any* user who changes their selected trainer, subsequent requests should immediately reflect the new trainer assignment
**Validates: Requirements 4.3**

## Testing Strategy

### Unit Tests
- Test specific examples: empty user list, authentication failures, network errors
- Test edge cases: users with missing optional data, invalid trainer IDs, malformed plan data
- Test UI states: loading, error, and empty states for both trainer and user dashboards
- Test integration points between frontend and backend
- Test plan assignment workflows: creation, update, deletion
- Test form validation and error handling in plan assignment modals

### Property-Based Tests
- Each property test runs minimum 100 iterations
- Tests generate random trainer, user, and plan data to verify universal properties
- Each test tagged with: **Feature: trainer-user-management, Property {number}: {property_text}**
- Property tests validate core business logic across all possible inputs
- Plan assignment tests generate various plan configurations to test robustness
- Authentication tests verify security across different user/trainer combinations

### Dual Testing Approach
- **Unit tests**: Verify specific examples, edge cases, and error conditions
- **Property tests**: Verify universal properties across all inputs
- Together: Comprehensive coverage ensuring both concrete correctness and general behavior
- Plan management requires both approaches due to complex trainer-user-plan relationships
- UI components need unit tests for specific states, property tests for data handling
