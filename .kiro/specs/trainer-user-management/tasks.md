# Implementation Plan: Trainer User Management and Plan Assignment

## Overview

This implementation adds the ability for trainers to view their enrolled users and assign personalized meal and workout plans through the trainer dashboard. The assigned plans are prominently displayed in the user dashboard with highlighting. The approach involves creating new backend entities and APIs for plan management, and updating both trainer and user dashboards to handle plan assignment and display.

## Tasks

- [x] 1. Create EnrolledUserResponse DTO
  - Create new DTO class with user fields safe for trainer viewing
  - Include id, name, email, fitnessGoal, age, gender, weights, and enrollment date
  - _Requirements: 1.2, 2.1, 3.3, 4.2_

- [ ]* 1.1 Write property test for EnrolledUserResponse
  - **Property 2: Response completeness**
  - **Validates: Requirements 1.2, 2.1, 3.3**

- [ ]* 1.2 Write property test for privacy protection
  - **Property 14: Privacy protection**
  - **Validates: Requirements 4.2**

- [x] 2. Add UserRepository query method
  - Add method to find users by selected trainer's email
  - Implement findBySelectedTrainer_User_Email query
  - _Requirements: 1.1, 3.2_

- [ ]* 2.1 Write property test for trainer filtering
  - **Property 1: Trainer-user filtering**
  - **Validates: Requirements 1.1, 3.2, 4.1**

- [x] 3. Implement TrainerService method
  - Add getEnrolledUsers method to retrieve and format user data
  - Handle authentication and trainer lookup
  - Sort users by enrollment date (most recent first)
  - _Requirements: 1.1, 2.5, 3.1_

- [ ]* 3.1 Write property test for sorting
  - **Property 13: Sorting consistency**
  - **Validates: Requirements 2.5**

- [ ]* 3.2 Write property test for conditional fields
  - **Property 6: Conditional field display**
  - **Validates: Requirements 2.2, 2.3**

- [ ]* 3.3 Write property test for enrollment date
  - **Property 7: Enrollment date inclusion**
  - **Validates: Requirements 2.4**

- [x] 4. Add TrainerController endpoint
  - Create GET /api/trainers/enrolled-users endpoint
  - Implement authentication and authorization
  - Handle error cases (unauthorized, trainer not found)
  - _Requirements: 3.1, 3.4, 3.5_

- [ ]* 4.1 Write property test for authentication
  - **Property 3: Authentication requirement**
  - **Validates: Requirements 3.1, 4.4**

- [ ]* 4.2 Write unit tests for controller endpoint
  - Test authentication scenarios and error cases
  - Test empty user list response
  - _Requirements: 3.4, 3.5_

- [x] 5. Checkpoint - Backend API complete
  - Ensure all backend tests pass, ask the user if questions arise.

- [x] 6. Create frontend API integration
  - Add fetchEnrolledUsers function to trainerApi.js
  - Handle authentication headers and error responses
  - _Requirements: 1.4, 1.5_

- [ ]* 6.1 Write unit tests for API integration
  - Test network error handling and authentication errors
  - _Requirements: 1.4, 1.5_

- [x] 7. Update TrainerDashboard component
  - Add "My Clients" section to display enrolled users
  - Implement loading, error, and empty states
  - Display user cards with name, email, fitness goal, and demographics
  - _Requirements: 1.2, 1.3, 1.4, 1.5, 2.1, 2.2, 2.3_

- [ ]* 7.1 Write unit tests for TrainerDashboard
  - Test component rendering with different data states
  - Test loading, error, and empty states
  - _Requirements: 1.3, 1.4, 1.5_

- [ ]* 7.2 Write property test for real-time updates
  - **Property 15: Real-time trainer changes**
  - **Validates: Requirements 4.3**

- [x] 8. Final integration and styling
  - Ensure responsive design for user cards
  - Add proper spacing and visual hierarchy
  - Test complete user flow from login to viewing enrolled users
  - _Requirements: 1.2, 2.1_

- [x] 9. Final checkpoint - Complete feature testing
  - Ensure all tests pass, verify end-to-end functionality, ask the user if questions arise.

- [ ] 10. Create MealPlan entity and repository
  - Create MealPlan JPA entity with relationships to User and Trainer
  - Implement MealPlanRepository with custom query methods
  - Add database migration for meal_plans table
  - _Requirements: 5.2, 5.3_

- [ ]* 10.1 Write property test for plan creation
  - **Property 4: Plan creation field acceptance**
  - **Validates: Requirements 5.2, 6.2**

- [ ]* 10.2 Write property test for plan associations
  - **Property 5: Plan-user-trainer association**
  - **Validates: Requirements 5.3, 6.3**

- [ ] 11. Create WorkoutPlan entity and repository
  - Create WorkoutPlan JPA entity with relationships to User and Trainer
  - Implement WorkoutPlanRepository with custom query methods
  - Add database migration for workout_plans table
  - _Requirements: 6.2, 6.3_

- [ ] 12. Create plan DTOs
  - Create MealPlanRequest, MealPlanResponse DTOs
  - Create WorkoutPlanRequest, WorkoutPlanResponse DTOs
  - Create UserPlansResponse DTO for user dashboard
  - _Requirements: 5.2, 6.2, 7.2, 7.3_

- [ ]* 12.1 Write property test for plan field display
  - **Property 9: Plan field display completeness**
  - **Validates: Requirements 7.2, 7.3**

- [ ] 13. Enhance TrainerService with plan management
  - Add assignMealPlan method with validation
  - Add assignWorkoutPlan method with validation
  - Add updateMealPlan and updateWorkoutPlan methods
  - Add deleteMealPlan and deleteWorkoutPlan methods
  - _Requirements: 5.2, 5.3, 5.5, 6.2, 6.3, 6.5_

- [ ]* 13.1 Write property test for plan creation authorization
  - **Property 10: Plan creation authorization**
  - **Validates: Requirements 8.1, 8.2**

- [ ]* 13.2 Write property test for plan ownership verification
  - **Property 12: Plan ownership verification**
  - **Validates: Requirements 8.4, 8.5**

- [ ] 14. Add UserService plan retrieval
  - Add getUserPlans method to retrieve user's assigned plans
  - Implement filtering by selected trainer
  - Handle cases where no plans are assigned
  - _Requirements: 7.1, 7.2, 7.3, 8.3_

- [ ]* 14.1 Write property test for plan retrieval filtering
  - **Property 11: Plan retrieval filtering**
  - **Validates: Requirements 8.3**

- [ ] 15. Add TrainerController plan endpoints
  - Add POST /api/trainers/assign-meal-plan/{userId} endpoint
  - Add POST /api/trainers/assign-workout-plan/{userId} endpoint
  - Add PUT /api/trainers/meal-plan/{planId} endpoint
  - Add PUT /api/trainers/workout-plan/{planId} endpoint
  - Add DELETE endpoints for plan removal
  - _Requirements: 5.1, 5.2, 5.3, 5.5, 6.1, 6.2, 6.3, 6.5_

- [ ]* 15.1 Write unit tests for plan endpoints
  - Test authentication and authorization scenarios
  - Test validation errors and edge cases
  - _Requirements: 8.1, 8.2, 8.4, 8.5_

- [ ] 16. Add UserController plan endpoint
  - Add GET /api/users/my-plans endpoint
  - Implement authentication and plan retrieval
  - Handle empty plan responses
  - _Requirements: 7.1, 7.2, 7.3, 8.3_

- [ ] 17. Checkpoint - Backend plan APIs complete
  - Ensure all backend plan tests pass, ask the user if questions arise.

- [ ] 18. Enhance EnrolledUserResponse with plan status
  - Add hasMealPlan and hasWorkoutPlan boolean fields
  - Update TrainerService to populate plan status indicators
  - _Requirements: 1.2, 5.4, 6.4_

- [ ] 19. Create frontend plan API functions
  - Add plan assignment functions to trainerApi.js
  - Add plan retrieval function to userApi.js
  - Handle authentication and error responses
  - _Requirements: 5.1, 5.5, 6.1, 6.5, 7.5_

- [ ]* 19.1 Write unit tests for plan API functions
  - Test network error handling and authentication
  - Test plan CRUD operations
  - _Requirements: 5.5, 6.5, 7.5_

- [ ] 20. Create plan assignment modals
  - Create MealPlanModal component for meal plan assignment
  - Create WorkoutPlanModal component for workout plan assignment
  - Implement form validation and error handling
  - Add loading states and success feedback
  - _Requirements: 5.1, 5.2, 6.1, 6.2_

- [ ]* 20.1 Write unit tests for plan modals
  - Test form validation and submission
  - Test error handling and loading states
  - _Requirements: 5.1, 5.2, 6.1, 6.2_

- [ ] 21. Enhance TrainerDashboard with plan assignment
  - Add plan assignment buttons to user cards
  - Integrate plan assignment modals
  - Add plan status indicators (meal/workout assigned)
  - Implement plan update and delete functionality
  - _Requirements: 5.1, 5.4, 6.1, 6.4_

- [ ]* 21.1 Write property test for real-time plan updates
  - **Property 8: Real-time plan updates**
  - **Validates: Requirements 5.5, 6.5, 7.5**

- [ ] 22. Create plan display components
  - Create MealPlanCard component for user dashboard
  - Create WorkoutPlanCard component for user dashboard
  - Implement highlighting and visual emphasis
  - Add expandable details for plan instructions
  - _Requirements: 7.1, 7.2, 7.3_

- [ ] 23. Enhance UserDashboard with plan display
  - Add "My Plans" section at the top of dashboard
  - Integrate MealPlanCard and WorkoutPlanCard components
  - Implement highlighting for assigned plans
  - Add empty state when no plans are assigned
  - _Requirements: 7.1, 7.2, 7.3, 7.4_

- [ ]* 23.1 Write unit tests for UserDashboard plan display
  - Test plan rendering with different data states
  - Test empty state and highlighting
  - _Requirements: 7.1, 7.4_

- [ ] 24. Implement real-time plan updates
  - Add plan update polling or WebSocket integration
  - Ensure user dashboard reflects trainer changes immediately
  - Handle plan deletion and creation updates
  - _Requirements: 5.5, 6.5, 7.5_

- [ ] 25. Final integration and styling
  - Ensure responsive design for plan components
  - Add proper spacing and visual hierarchy
  - Implement consistent styling across trainer and user dashboards
  - Test complete plan assignment workflow
  - _Requirements: 5.4, 6.4, 7.1_

- [ ] 26. Final checkpoint - Complete plan assignment feature
  - Ensure all tests pass, verify end-to-end plan assignment functionality, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Property tests validate universal correctness properties
- Unit tests validate specific examples and edge cases
- Backend tasks should be completed before frontend tasks
- Plan assignment builds on existing trainer-user management functionality
- The feature leverages existing User.selectedTrainer relationship for authorization